# compress

Pure-Fero DEFLATE, zlib, gzip, and LZ4 compression and decompression streams.

Part of the official [fero-crates](https://github.com/fero-crates) ecosystem for the [Fero](https://github.com/fero-lang/fero) programming language.

## Usage

Add `compress` to your `fero.toml`:

```toml
[dependencies]
compress = "0.3.0"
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

LZ4 block & streaming frame compression:

```fero
use std::io::{Read, Write};

use compress::{Lz4Decoder, Lz4Encoder, lz4};

let block = lz4::compress_block(b"fast fast fast fast");
assert_eq!(lz4::decompress_block(block.as_slice(), 19).unwrap(), b"fast fast fast fast");

let mut enc = Lz4Encoder::new(Vec::new());
enc.write_all(b"streaming lz4 frame").unwrap();
let frame = enc.finish().unwrap();

let mut out = String::new();
Lz4Decoder::new(frame.as_slice()).read_to_string(&mut out).unwrap();
assert_eq!(out, "streaming lz4 frame");
```

## Features

| Feature | Default | Description |
| --- | --- | --- |
| `zlib` | yes | Zlib framing (`ZlibEncoder`, `ZlibDecoder`) via `adler32` |
| `gzip` | yes | Gzip framing (`GzEncoder`, `GzDecoder`, `MultiGzDecoder`, `GzBuilder`, `GzHeader`) via `crc32` |
| `lz4` | yes | LZ4 block (`lz4::*`) and standard LZ4 Frame streams (`Lz4Encoder`, `Lz4Decoder`), zero dependencies |

Disable default features (`default-features = false`) for raw DEFLATE (`DeflateEncoder`, `DeflateDecoder`) with zero external dependencies.

## Documentation

API documentation is hosted on the [Fero Registry](https://fero-lang.github.io/registry/crates/compress.html).

## License

MIT
