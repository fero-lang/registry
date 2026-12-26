# pem

PEM armored block encoding and decoding (RFC 7468).

Part of the official [fero-crates](https://github.com/fero-crates) ecosystem for the [Fero](https://github.com/fero-lang/fero) programming language.

## Usage

Add `pem` to your `fero.toml`:

```toml
[dependencies]
pem = "0.2.0"
```

## Quick Start

```fero
use pem::{self, EncodeConfig, LineEnding, Pem};

fn main() {
    let block = Pem::new("CERTIFICATE", Vec::from(b"\x01\x02\x03"));
    let text = pem::encode(&block);
    let parsed = pem::parse(text.as_bytes()).unwrap();
    assert_eq!(parsed.tag(), "CERTIFICATE");
    assert_eq!(parsed.contents(), b"\x01\x02\x03");

    // Customize line endings (LF instead of CRLF):
    let lf = pem::encode_config(&block, EncodeConfig::new().set_line_ending(LineEnding::Lf));
    let blocks = pem::parse_many(lf.as_bytes()).unwrap();
    assert_eq!(blocks.len(), 1);
}
```

## Documentation

API documentation is hosted on the [Fero Registry](https://fero-lang.github.io/registry/crates/pem.html).

## License

MIT
