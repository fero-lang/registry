# codegen

Standalone, zero-dependency native code generation, SSA optimization, linking, and JIT execution library for Fero.

## Features

- **High-Level IR Builder** (`aot` / `jit` features, re-exported at the crate root and via `codegen::prelude`): Ergonomic `FunctionBuilder` with automatic SSA construction (`declare_var` / `def_var` / `use_var`), explicit phis, integer/float arithmetic, stack slots, memory/atomic ops, and direct/extern/indirect C-ABI calls.
- **In-Memory JIT (`jit` feature)**: Cross-platform W^X executable memory (`ExecBuffer` for macOS `MAP_JIT`, Linux `mmap+mprotect`, Windows `VirtualAlloc+VirtualProtect`), in-memory relocation patching with automatic ARM64/AMD64 far-call veneers, and host `extern "C"` callback binding.
- **AOT Linking (`link` / `aot` features)**: Built-in Mach-O, ELF, PE/COFF, and WebAssembly linkers — produce standalone native executables via `AotModule` with zero external linker or C toolchain dependencies.
- **SSA Backend & Encoders (`ssa` feature)**: Frontend-independent SSA IR, CSE/prove/LICM/unroll/SLP/vectorization passes, greedy register allocator, spill-slot sharing, ARM64/AMD64/Wasm code emitters, assemblers, and object model.

## Feature Flags

| Feature | Default | Description |
| --- | --- | --- |
| `ssa` | Yes (via `aot`/`jit`) | SSA IR, optimizer, register allocator, and target backends |
| `link` | Yes (via `aot`) | Built-in Mach-O, ELF, PE/COFF, and WebAssembly linkers |
| `aot` | Yes | High-level `FunctionBuilder` + `AotModule` (enables `ssa`, `link`) |
| `jit` | Yes | High-level `FunctionBuilder` + W^X `JitModule` (enables `ssa`) |

## Quick Start (JIT)

```fero
use codegen::prelude::*;

let mut fb = Function::builder("add", Signature::new(vec![Type::I64, Type::I64], Type::I64));
let sum = fb.add(fb.param(0), fb.param(1));
fb.ret(sum);

let mut jit = JitModule::new();
jit.define_function(fb.build());
let code = jit.finalize().unwrap();
let add: extern "C" fn(i64, i64) -> i64 =
    unsafe { std::mem::transmute(code.get_fn_ptr("add").unwrap()) };
assert_eq!(add(20, 22), 42);
```

## Examples & Benchmarks

```sh
fero run --example jit_basic
fero run --example aot_hello
fero bench
```
