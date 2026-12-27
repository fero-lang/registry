# cfb

Pure-Fero OLE2 Compound File Binary (CFB v3) container reader and writer.

Part of the official [fero-crates](https://github.com/fero-crates) ecosystem for the [Fero](https://github.com/fero-lang/fero) programming language.

## Usage

```fero
use cfb::{CfbArchive, CfbWriter};

let mut w = CfbWriter::new();
w.add_stream("hello", b"world".to_vec()).unwrap();
let archive = CfbArchive::parse(&w.finish().unwrap()).unwrap();
assert_eq!(archive.stream("hello").unwrap(), b"world");
```

## License

MIT
