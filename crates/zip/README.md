# zip

Pure-Fero deterministic ZIP archive reader and writer (Store + Deflate).

Part of the official [fero-crates](https://github.com/fero-crates) ecosystem for the [Fero](https://github.com/fero-lang/fero) programming language.

## Usage

Add `zip` to your `fero.toml`:

```toml
[dependencies]
zip = "0.3.0"
```

```fero
use zip::{ZipArchive, ZipWriter};

let mut w = ZipWriter::new();
w.add_file("hello.txt", b"hello fero\n").unwrap();
let bytes = w.finish();

let archive = ZipArchive::new(bytes.as_slice()).unwrap();
assert_eq!(archive.read_file("hello.txt").unwrap(), b"hello fero\n");
```

Directory helpers are available via `ZipWriter::pack_dir(src_dir)`, `ZipWriter::pack_dir_with(src_dir, filter)`, `ZipArchive::extract_to(&self, dest_dir)`, and `ZipArchive::unpack_to(data, dest_dir)`.

## Documentation

API documentation is hosted on the [Fero Registry](https://fero-lang.github.io/registry/crates/zip.html).

## License

MIT
