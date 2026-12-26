# tempfile

Cross-platform temporary files and directories with automatic cleanup on drop.

Part of the official [fero-crates](https://github.com/fero-crates) ecosystem for the [Fero](https://github.com/fero-lang/fero) programming language.

## Features

- **`TempDir`**: creates a uniquely named temporary directory and recursively removes it on drop, with `keep()` and `close()` controls.
- **`NamedTempFile`**: creates an exclusively opened temporary file, supports reading/writing/seeking, and closes the handle before removing the path on drop. Supports `keep()`, `persist()` (returning `Result<File, PersistError>` so callers can recover on failure), and `close()`. Note that cleanup runs on `Drop`, so abnormal termination (`SIGKILL` / `abort`) leaves named files on disk.
- **`Builder`**: customize filename prefix, suffix, and random suffix length for both files and directories (validating that prefixes/suffixes cannot escape the target directory).
- **Zero dependencies**: built entirely on `std`.

## Usage

Add `tempfile` to your `fero.toml`:

```toml
[dependencies]
tempfile = "0.2"
```

```fero
use std::io::{Read, Seek, SeekFrom, Write};

fn main() -> std::io::Result<()> {
    // Temporary directory cleaned up automatically on drop.
    let dir = tempfile::tempdir()?;
    std::fs::write(dir.path().join("hello.txt"), "world")?;

    // Temporary file with custom prefix/suffix.
    let mut file = tempfile::Builder::new()
        .prefix("report-")
        .suffix(".txt")
        .tempfile_in(dir.path())?;
    file.write_all(b"hello tempfile")?;
    file.seek(SeekFrom::Start(0))?;

    let mut content = String::new();
    file.read_to_string(&mut content)?;
    assert_eq!(content, "hello tempfile");
    Ok(())
}
```

## Documentation

API documentation is hosted on the [Fero Registry](https://fero-lang.github.io/registry/crates/tempfile.html).

## License

MIT
