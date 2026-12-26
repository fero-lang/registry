# bitflags

A Fero library providing the `bitflags!` macro to generate typesafe bitmask flag structures, modeled after Rust's `bitflags` 2.x.

## Installation

Add `bitflags` to your `fero.toml`:

```toml
[dependencies]
bitflags = "0.1"
```

To enable `serde` support:

```toml
[dependencies]
bitflags = { version = "0.1", features = ["serde"] }
```

## Quick Start

```fero
use bitflags::bitflags;

bitflags! {
    #[derive(Copy, Clone, Debug, PartialEq, Eq, Hash)]
    pub struct Permissions: u32 {
        /// Read access.
        const READ    = 0b0001;
        /// Write access.
        const WRITE   = 0b0010;
        /// Execute access.
        const EXECUTE = 0b0100;
        /// Combined read and write access.
        const RW      = Self::READ.bits() | Self::WRITE.bits();
    }
}

fn main() {
    let mut perms = Permissions::READ | Permissions::WRITE;
    assert!(perms.contains(Permissions::RW));
    println!("Active: {} ({:#x})", perms, perms); // READ | WRITE (0x3)

    perms.remove(Permissions::WRITE);
    perms.insert(Permissions::EXECUTE);

    let parsed: Permissions = "READ | EXECUTE".parse().unwrap();
    assert_eq!(parsed, perms);
}
```

## Highlights

- **Zero dependencies by default**: Pure Fero declarative macro (`pub macro_rules! bitflags`) + core `Flags` and `Bits` traits.
- **`const fn` bit operations**: Use `empty`, `all`, `bits`, `from_bits`, `from_bits_truncate`, `from_bits_retain`, `union`, `intersection`, `difference`, `symmetric_difference`, and `complement` in `const` contexts.
- **Full operator & collection traits**: `|`, `|=`, `&`, `&=`, `^`, `^=`, `-`, `-=`, `!`, `Extend`, `FromIterator`, `IntoIterator`.
- **Unnamed / external bits**: Supports `const _ = !0;` and `from_bits_retain` for preserving reserved or unknown bits.
- **Formatting & parsing**: `Display` (`A | B`), `Binary`, `LowerHex`, `UpperHex`, `Octal`, `FromStr`, and `parser::{to_string, to_writer, from_str, from_str_truncate, from_str_strict}`.
- **Optional `serde` feature**: Automatic `Serialize` / `Deserialize` (human-readable `"A | B"` strings for JSON/TOML, raw integer bits for binary formats), plus explicit `bitflags::serde::{serialize_bits, deserialize_bits}`.

## License

MIT
