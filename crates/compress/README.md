# compress

Pure-Fero DEFLATE, zlib, and gzip compression and decompression streams.

Part of the official [fero-crates](https://github.com/fero-crates) ecosystem for the [Fero](https://github.com/fero-lang/fero) programming language.

## Usage

Add `compress` to your `fero.toml`:

```toml
[dependencies]
compress = "0.2.0"
```

```fero
use std::io::{Read, Write};

use compress::{Compression, GzDecoder, GzEncoder};

let mut enc = GzEncoder::new(Vec::new(), Compression::default());
enc.write_all(b"hello, hello, hello").unwrap();
let gz = enc.finish().unwrap();

let mut dec = GzDecoder::new(gz.as_slice());
let mut out = String::new();
dec.read_to_string(&mut out).unwrap();
assert_eq!(out, "hello, hello, hello");
```

## Features

| Feature | Default | Description |
| --- | --- | --- |
| `zlib` | yes | Zlib framing (`ZlibEncoder`, `ZlibDecoder`) via `adler32` |
| `gzip` | yes | Gzip framing (`GzEncoder`, `GzDecoder`, `MultiGzDecoder`, `GzBuilder`, `GzHeader`) via `crc32` |

Disable default features (`default-features = false`) for raw DEFLATE (`DeflateEncoder`, `DeflateDecoder`) with zero external dependencies.

## Documentation

API documentation is hosted on the [Fero Registry](https://fero-lang.github.io/registry/crates/compress.html).

## License

MIT
