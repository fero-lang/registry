# cpio

Pure-Fero deterministic SVR4 `newc` (`070701`) CPIO archive reader and writer.

Part of the official [fero-crates](https://github.com/fero-crates) ecosystem for the [Fero](https://github.com/fero-lang/fero) programming language.

## Usage

```fero
use cpio::{CpioArchive, CpioWriter};

let mut w = CpioWriter::new();
w.add_file("./bin/demo", 0o755, b"hello").unwrap();
let archive = CpioArchive::parse(&w.finish()).unwrap();
assert_eq!(archive.get("./bin/demo").unwrap().data, b"hello");
```

## License

MIT
