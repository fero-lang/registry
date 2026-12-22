# lua

A pure-Fero, zero-dependency, sandboxed **Lua 5.4** bytecode virtual machine designed for game modding, embedded scripting, and cross-platform runtimes (Linux, macOS, Windows, and `js-wasm32`).

## Features

- **Full Lua 5.4 language**: 64-bit integers & IEEE-754 floats, byte-safe strings, hybrid array/hash tables, lexical closures & upvalues, all metamethods, `<const>` & `<close>` variables, `goto`/`::label::`, varargs, multi-returns, proper tail calls, and stackful coroutines.
- **Mark-Sweep Garbage Collector**: automatically collects cyclic tables, closures, coroutines, and unreferenced host callbacks.
- **Sandbox-first for game mods**:
  - `Lua::new()` enables `StdLib::SAFE` only (no filesystem, shell, or OS process access).
  - Uncatchable instruction budget (`set_instruction_limit`) prevents infinite loops.
  - Uncatchable heap memory budget (`set_memory_limit`) prevents OOM attacks.
  - Custom `print` handler & sandboxed virtual module loader for `require`.
  - Per-mod isolated environments via `load_with_env`.
- **Ergonomic host interop**:
  - Register host functions with `set_function` / `create_function`.
  - Expose typed host objects via `create_userdata` with metatables (`__index`, `__tostring`, `__add`, etc.).
  - Yield Lua coroutines directly from host functions (`ctx.yield_values(...)`) for frame-paced AI/dialogue scripts (`wait(1.5)`).
- **Complete standard libraries**:
  - Default (`StdLib::SAFE`): `base`, `math` (deterministic `xoshiro256**`), `table`, `string` (including full Lua 5.4 pattern matching, `format`, and `pack`/`unpack`/`packsize`), `utf8`, `coroutine`, and sandboxed `package`/`require`.
  - Opt-in (`StdLib::OS_TIME`, `StdLib::IO`, `StdLib::OS`, `StdLib::DEBUG`, `StdLib::ALL`).

## Quick Start

```fero
use lua::prelude::*;

fn main() -> LuaResult<()> {
    let mut vm = Lua::new()?;
    vm.set_instruction_limit(Some(100_000));
    vm.set_memory_limit(Some(4 * 1024 * 1024));

    vm.set_function("deal_damage", |ctx| {
        let target = ctx.arg_str(0)?;
        let amount = ctx.arg_int(1)?;
        Ok(vec![Value::from(format!("{} took {} damage", target, amount))])
    })?;

    let res = vm.eval("deal_damage('Goblin', 25)")?;
    println!("{}", res);
    Ok(())
}
```

## Running Examples, Tests & Benchmarks

```bash
fero test
fero run --example basic
fero bench
```

## License

MIT
