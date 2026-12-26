# adler32

Adler-32 rolling checksum (RFC 1950).

Part of the official [fero-crates](https://github.com/fero-crates) ecosystem for the [Fero](https://github.com/fero-lang/fero) programming language.

## Usage

Add `adler32` to your `fero.toml`:

```toml
[dependencies]
adler32 = "0.2.0"
```

## Quick Start

```fero
use adler32::{self, Adler32};

// One-shot checksum
assert_eq!(adler32::hash(b"Wikipedia"), 0x11e6_0398);

// Incremental hashing
let mut h = Adler32::new();
h.write_slice(b"Wiki");
h.write_slice(b"pedia");
assert_eq!(h.checksum(), 0x11e6_0398);

// Reset and reuse
h.reset();
h.write_slice(b"abc");
assert_eq!(h.checksum(), 0x024d_0127);
```

## Documentation

API documentation is hosted on the [Fero Registry](https://fero-lang.github.io/registry/crates/adler32.html).

## License

MIT
