# ar

Pure-Fero deterministic Unix `ar` archive reader and writer (reads GNU/SysV, BSD and Debian `.deb` archives, long names included; writes names of up to 16 bytes).

Part of the official [fero-crates](https://github.com/fero-crates) ecosystem for the [Fero](https://github.com/fero-lang/fero) programming language.

## Usage

```fero
use ar::{ArArchive, ArWriter};

let mut w = ArWriter::new();
w.add_file("debian-binary", b"2.0\n").unwrap();
let archive = ArArchive::parse(&w.finish()).unwrap();
assert_eq!(archive.get("debian-binary").unwrap().data, b"2.0\n");
```

## License

MIT
