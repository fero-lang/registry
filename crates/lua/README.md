# lua

A pure-Fero, sandboxed **Lua 5.4** bytecode virtual machine with optional native JIT compilation, generic host bindings, declarative `UserData` traits, stackful coroutines, and optional `serde` support (Linux, macOS, Windows, and `js-wasm32`).

## Features

- **Full Lua 5.4 language**: 64-bit integers & IEEE-754 floats, byte-safe strings, hybrid array/hash tables, lexical closures & upvalues, all metamethods, `<const>` & `<close>` variables, `goto`/`::label::`, varargs, multi-returns, proper tail calls, and stackful coroutines.
- **Zero-`RefCell` generic host API**: `IntoLua`, `FromLua`, `IntoLuaMulti`, and `FromLuaMulti` (backed by a stack-first zero-allocation `MultiValue` buffer) automatically convert primitives, strings, `Option`, `Vec`, `HashMap`, `BTreeMap`, tuples, and Lua handles across `Lua::eval`, `Lua::set_function`, `Table::get`/`set`, `Function::call`, and `Thread::resume`.
- **Declarative `UserData`**: implement `UserData` once for any Fero struct to register typed methods, mutating methods, and metamethods with automatically cached metatables.
- **Optional `jit` feature**: enable `features = ["jit"]` for a type-specialized native SSA JIT compiler powered by `codegen` (with unboxed numeric arrays, register-promoted table fields, direct native recursion, and pure deoptimization back to the bytecode interpreter — automatically yielding to the interpreter when `set_instruction_limit` is active).
- **Optional `serde` feature**: enable `features = ["serde"]` for `Lua::to_value` / `Lua::from_value` direct conversion between any `Serialize` / `DeserializeOwned` Fero type and Lua tables.
- **Sandbox-first**: `Lua::new()` enables `StdLib::SAFE` only (no filesystem, shell, or OS access), with uncatchable instruction (`set_instruction_limit`) and memory (`set_memory_limit`) budgets, custom `print` sinks, virtual `require` modules, and per-mod isolated environments (`load_with_env`).
- **Complete standard libraries**:
  - Default (`StdLib::SAFE`): `base`, `math` (deterministic `xoshiro256**`), `table`, `string` (full Lua 5.4 patterns, `format`, `pack`/`unpack`/`packsize`), `utf8`, `coroutine`, and virtual `package`/`require`.
  - Opt-in (`StdLib::OS_TIME`, `StdLib::IO`, `StdLib::OS`, `StdLib::DEBUG`, `StdLib::ALL`).

## Quick Start

```fero
use lua::prelude::*;

fn main() -> LuaResult<()> {
    let mut lua = Lua::new()?;
    lua.set_instruction_limit(Some(100_000));

    // Typed host callbacks with automatic argument unpacking & return conversion
    lua.set_function("add", |_, (a, b): (i64, i64)| Ok(a + b))?;
    lua.set_function("greet", |_, name: String| Ok(format!("Hello, {}!", name)))?;

    let sum: i64 = lua.eval("add(20, 22)")?;
    let msg: String = lua.eval("greet('Fero')")?;
    println!("{} ({})", msg, sum);

    // Generic table & function handles
    let cfg = lua.create_table()?;
    cfg.set(&mut lua, "width", 1280)?;
    let width: i64 = cfg.get(&mut lua, "width")?;
    println!("width = {}", width);
    Ok(())
}
```

## Limits and Differences from PUC-Rio Lua

- Lua functions may recurse about 200000 levels deep, as in PUC-Rio Lua, also through metamethods and `pcall`. Calls that go through the host (metamethods called by a library function, `sort` and `gsub` callbacks, nested coroutines) are limited to 200, or less on a thread with a small stack, and then fail with `C stack overflow`.
- `coroutine.yield` works where it does in PUC-Rio Lua: in metamethods (`__close` too), in the iterators of a generic `for`, and through `pcall`, `xpcall`, `pairs` and `dofile`. It fails with `attempt to yield across a C-call boundary` in what another library function calls (`table.sort`, `string.gsub`, `load`, `tostring`, `require`, ...), in the message handler of `xpcall`, and in a Lua function that the host has called with `Function::call`.
- An error that nothing in a coroutine catches runs its `__close` handlers at once, where they may not yield. After an error in `coroutine.resume`, PUC-Rio Lua leaves them to `coroutine.close`.
- `os.date` and `os.time` use UTC, with or without `!`, and the names of the C locale.
- With a memory limit the heap may be over it by up to a quarter for a short time, see `Lua::set_memory_limit`.
- The message handler of `xpcall` runs after the stack is unwound and the `__close` handlers have run, so `debug.traceback` as the handler does not show where the error happened.
- There are no finalizers: `__gc` is never called. Use `<close>`.

## Performance (`--features jit` vs Official LuaJIT 2.1)

Measured on Apple Silicon (`macos-arm64`) against official `LuaJIT 2.1` (`arm64`):

| Benchmark | Interpreter | Official LuaJIT 2.1 | `lua --features jit` | Speedup vs Interp |
|---|---:|---:|---:|---:|
| `sum_10000` | `33.03 µs` | `2.45 µs` | `2.46 µs` | **13.4x** |
| `sum_10M` | `32.85 ms` | `5.94 ms` | `2.25 ms` | **14.6x** |
| `fib(18)` | `143.40 µs` | `9.88 µs` | `8.31 µs` | **17.3x** |
| `fib(30)` | `46.52 ms` | `3.18 ms` | `2.60 ms` | **17.9x** |
| `mandelbrot_200` | `30.00 ms` | `1.69 ms` | `1.24 ms` | **24.2x** |
| `sieve_100k` | `10.73 ms` | `351.49 µs` | `303.15 µs` | **35.4x** |
| `dot_f64_100k` | `1.56 ms` | `63.85 µs` | `62.86 µs` | **24.8x** |
| `table_fields_100k` | `29.22 ms` | `62.40 µs` | `54.53 µs` | **536x** |
| `table_ops_500` | `84.88 µs` | `20.76 µs` | `23.49 µs` | **3.6x** |

## Running Examples, Tests & Benchmarks

```bash
fero test
fero test --all-features
fero run --example basic
fero run --example coroutines_sandbox --features jit
fero run --example serde_config --features serde
fero bench
fero bench --features jit
```

## License

MIT
