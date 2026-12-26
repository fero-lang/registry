# which

Cross-platform utility to locate executable programs in `PATH` or by direct path.

Part of the official [fero-crates](https://github.com/fero-crates) ecosystem for the [Fero](https://github.com/fero-lang/fero) programming language.

## Platform Behavior

- **Windows**: respects `PATHEXT` (defaulting to `.COM;.EXE;.BAT;.CMD` when unset). Candidates that already end with a `PATHEXT` entry (ASCII case-insensitive) or have a file extension are checked as-is first, followed by appending each `PATHEXT` entry. Requires the target to be a regular file, and treats `/`, `\`, and drive prefixes (such as `C:`) as direct paths.
- **Unix (Linux / macOS)**: splits `PATH` on `:` (empty components in a non-empty `PATH` denote the current directory `.`, per POSIX) and requires the target to be a regular file executable by the current user (`access(X_OK)` and execute permission bit set). Treats `/` as a direct path separator.
- **WebAssembly (`js-wasm32`)**: splits `PATH` on `:` (empty components in a non-empty `PATH` denote `.`) and requires the target to be a regular file (`metadata(path).is_file()`). Treats `/` as a direct path separator.

## Usage

Add `which` to your `fero.toml`:

```toml
[dependencies]
which = "0.1.1"
```

```fero
use std::ffi::OsStr;

fn main() -> Result<(), which::Error> {
    let path = which::which("fero")?;
    println!("{}", path.display());

    let all = which::which_all("fero")?;
    println!("found {} match(es)", all.len());

    let custom = which::which_in("my-tool", Some(OsStr::new("/usr/local/bin")), ".")?;
    println!("{}", custom.display());
    Ok(())
}
```

## Documentation

API documentation is hosted on the [Fero Registry](https://fero-lang.github.io/registry/crates/which.html).

## License

MIT
