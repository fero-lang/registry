# crc32

Fast IEEE 802.3 CRC-32 checksum (slicing-by-8).

Part of the official [fero-crates](https://github.com/fero-crates) ecosystem for the [Fero](https://github.com/fero-lang/fero) programming language.

## Usage

Add `crc32` to your `fero.toml`:

```toml
[dependencies]
crc32 = "0.2.0"
```

## Quick Start

```fero
use crc32::{self, Hasher};

// One-shot checksum
assert_eq!(crc32::hash(b"123456789"), 0xcbf4_3926);

// Incremental hashing
let mut h = Hasher::new();
h.update(b"1234");
h.update(b"56789");
assert_eq!(h.amount(), 9);
assert_eq!(h.checksum(), 0xcbf4_3926);
assert_eq!(h.finalize(), 0xcbf4_3926);

// Combining independent checksums
let combined = Hasher::combine_checksums(crc32::hash(b"1234"), crc32::hash(b"56789"), 5);
assert_eq!(combined, 0xcbf4_3926);
```

## Documentation

API documentation is hosted on the [Fero Registry](https://fero-lang.github.io/registry/crates/crc32.html).

## License

MIT
