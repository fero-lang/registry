# tar

Pure-Fero deterministic POSIX `ustar` TAR archive reader and writer.

Part of the official [fero-crates](https://github.com/fero-crates) ecosystem for the [Fero](https://github.com/fero-lang/fero) programming language.

## Usage

```fero
use tar::{TarArchive, TarWriter};

let mut w = TarWriter::new();
w.add_dir("./usr", 0o755).unwrap();
w.add_file("./usr/hello.txt", 0o644, b"hello tar").unwrap();
let archive = TarArchive::parse(&w.finish()).unwrap();
assert_eq!(archive.get("./usr/hello.txt").unwrap().data, b"hello tar");
```

## License

MIT
