# base64

Standard and URL-safe Base64 encoding and decoding (RFC 4648).

Part of the official [fero-crates](https://github.com/fero-crates) ecosystem for the [Fero](https://github.com/fero-lang/fero) programming language.

## Usage

Add `base64` to your `fero.toml`:

```toml
[dependencies]
base64 = "0.2.0"
```

## Engines

`use base64::prelude::*;` brings the `Engine` trait and the four common engines into scope:

| Engine | Alphabet | Padding |
|---|---|---|
| `BASE64_STANDARD` | `A-Z a-z 0-9 + /` | `=` written, required |
| `BASE64_STANDARD_NO_PAD` | `A-Z a-z 0-9 + /` | none written, none allowed |
| `BASE64_URL_SAFE` | `A-Z a-z 0-9 - _` | `=` written, required |
| `BASE64_URL_SAFE_NO_PAD` | `A-Z a-z 0-9 - _` | none written, none allowed |

## Quick Start

```fero
use base64::prelude::*;

assert_eq!(BASE64_STANDARD.encode(b"hello"), "aGVsbG8=");
assert_eq!(BASE64_STANDARD.decode("aGVsbG8=").unwrap(), b"hello");
assert_eq!(BASE64_URL_SAFE_NO_PAD.encode(b"\xfb\xff"), "-_8");
assert_eq!(BASE64_URL_SAFE_NO_PAD.decode("-_8").unwrap(), b"\xfb\xff");
```

Custom alphabets and padding modes can be configured with `engine::GeneralPurpose`:

```fero
use base64::{
    alphabet,
    engine::{Engine, GeneralPurpose, general_purpose},
};

let engine = GeneralPurpose::new(&alphabet::CRYPT, general_purpose::NO_PAD);
assert_eq!(engine.encode(b"hello"), "O4JgP4w");
assert_eq!(engine.decode("O4JgP4w").unwrap(), b"hello");
```

## Documentation

API documentation is hosted on the [Fero Registry](https://fero-lang.github.io/registry/crates/base64.html).

## License

MIT
