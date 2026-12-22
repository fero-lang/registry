# lua

A pure-Fero, zero-dependency, sandboxed **Lua 5.4** bytecode virtual machine with generic host bindings, declarative `UserData` traits, stackful coroutines, and optional `serde` support (Linux, macOS, Windows, and `js-wasm32`).

## Features

- **Full Lua 5.4 language**: 64-bit integers & IEEE-754 floats, byte-safe strings, hybrid array/hash tables, lexical closures & upvalues, all metamethods, `<const>` & `<close>` variables, `goto`/`::label::`, varargs, multi-returns, proper tail calls, and stackful coroutines.
- **Zero-`RefCell` generic host API**: `IntoLua`, `FromLua`, `IntoLuaMulti`, and `FromLuaMulti` (backed by a stack-first zero-allocation `MultiValue` buffer) automatically convert primitives, strings, `Option`, `Vec`, `HashMap`, `BTreeMap`, tuples, and Lua handles across `Lua::eval`, `Lua::set_function`, `Table::get`/`set`, `Function::call`, and `Thread::resume`.
- **Declarative `UserData`**: implement `UserData` once for any Fero struct to register typed methods, mutating methods, and metamethods with automatically cached metatables.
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

## Running Examples, Tests & Benchmarks

```bash
fero test
fero test --all-features
fero run --example basic
fero bench
```

## License

MIT
