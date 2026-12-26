# hex

Hexadecimal encoding and decoding.

Part of the official [fero-crates](https://github.com/fero-crates) ecosystem for the [Fero](https://github.com/fero-lang/fero) programming language.

## Usage

Add `hex` to your `fero.toml`:

```toml
[dependencies]
hex = "0.1.3"
```

## Quick Start

```fero
use hex::{self, FromHex, ToHex};

// Functions
assert_eq!(hex::encode("Hello"), "48656c6c6f");
assert_eq!(hex::encode_upper(b"\xca\xfe"), "CAFE");
assert_eq!(hex::decode("48656c6c6f").unwrap(), b"Hello");

// Traits (including fixed-size byte arrays)
assert_eq!(b"\xca\xfe".encode_hex(), "cafe");
assert_eq!(b"\xca\xfe".encode_hex_upper(), "CAFE");
assert_eq!(<[u8; 2]>::from_hex("cafe").unwrap(), [0xca, 0xfe]);

// Slice APIs (zero heap allocation)
let mut enc = [0u8; 4];
hex::encode_to_slice_upper(b"\xca\xfe", &mut enc).unwrap();
assert_eq!(&enc[..], b"CAFE");

let mut dec = [0u8; 2];
hex::decode_to_slice("cafe", &mut dec).unwrap();
assert_eq!(dec, [0xca, 0xfe]);
```

## Documentation

API documentation is hosted on the [Fero Registry](https://fero-lang.github.io/registry/crates/hex.html).

## License

MIT
