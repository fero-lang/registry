# cab

Pure-Fero Microsoft Cabinet (`.cab`) archive writer supporting Store and MSZIP (DEFLATE) compression.

Part of the official [fero-crates](https://github.com/fero-crates) ecosystem for the [Fero](https://github.com/fero-lang/fero) programming language.

## Usage

```fero
use cab::{CabCompression, CabWriter};

let mut w = CabWriter::new(CabCompression::MsZip);
w.add_file("app.exe", b"hello cabinet".to_vec()).unwrap();
let bytes = w.finish().unwrap();
assert_eq!(&bytes[0..4], b"MSCF");
```

## License

MIT
