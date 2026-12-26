# open

Cross-platform utility to open URLs, HTML files, documents, and folders in the user's default web browser or system application.

Part of the official [fero-crates](https://github.com/fero-crates) ecosystem for the [Fero](https://github.com/fero-lang/fero) programming language.

## Platform Support

- **Windows**: calls Win32 `ShellExecuteW` directly via `shell32.dll` (no `cmd.exe` flash, no `explorer.exe` path quirks); `reveal` canonicalizes relative paths for `explorer.exe /select`.
- **macOS**: invokes `/usr/bin/open` (`-a` for a specific app, `-R` to reveal in Finder).
- **Linux / Unix / WSL**: detects WSL (`wslview`, escaped `cmd.exe /D /V:OFF /C start`, and `powershell.exe`), otherwise tries `xdg-open`, `gio open`, `gnome-open`, and `kde-open`. `with` / `with_async` spawn the target application detached.
- **WebAssembly (`wasm32`)**: returns `std::io::ErrorKind::Unsupported`.

## Usage

Add `open` to your `fero.toml`:

```toml
[dependencies]
open = "0.1.4"
```

### Synchronous API

```fero
fn main() -> std::io::Result<()> {
    open::that("https://fero-lang.github.io/registry/")?;
    Ok(())
}
```

### Asynchronous API

When calling from async code, prefer `that_async`, `with_async`, and `reveal_async`:

```fero
async fn main() -> std::io::Result<()> {
    open::that_async("https://fero-lang.github.io/registry/").await?;
    Ok(())
}
```

## Documentation

API documentation is hosted on the [Fero Registry](https://fero-lang.github.io/registry/crates/open.html).

## License

MIT
