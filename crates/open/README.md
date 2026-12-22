# open

Cross-platform utility to open URLs, HTML files, documents, and folders in the user's default web browser or system application.

Part of the official [fero-crates](https://github.com/fero-crates) ecosystem for the [Fero](https://github.com/fero-lang/fero) programming language.

## Platform Support

- **Windows**: calls Win32 `ShellExecuteW` directly via `shell32.dll` (no `cmd.exe` flash, no `explorer.exe` path quirks).
- **macOS**: invokes `/usr/bin/open` (`-a` for a specific app, `-R` to reveal in Finder).
- **Linux / Unix / WSL**: detects WSL (`wslview` / `cmd.exe /C start`), otherwise tries `xdg-open`, `gio open`, `gnome-open`, and `kde-open`.

## Usage

Add `open` to your `fero.toml`:

```toml
[dependencies]
open = "0.1.0"
```

```fero
fn main() -> std::io::Result<()> {
    open::that("https://fero-lang.github.io/registry/")?;
    Ok(())
}
```

## Documentation

API documentation is hosted on the [Fero Registry](https://fero-lang.github.io/registry/crates/open.html).

## License

MIT
