# dirs

A zero-dependency, cross-platform library that provides platform-standard locations of directories for user-facing applications (configuration, cache, data, home, and user folders).

Part of the official [fero-crates](https://github.com/fero-crates) ecosystem for the [Fero](https://github.com/fero-lang/fero) programming language.

## Platform Support

- **Linux / Unix**: follows the [XDG Base Directory Specification](https://specifications.freedesktop.org/basedir-spec/latest/) and parses `$XDG_CONFIG_HOME/user-dirs.dirs` (`xdg-user-dirs`). Relative XDG environment variables are ignored per the specification.
- **macOS**: follows Apple's Standard Directories (`~/Library/Application Support`, `~/Library/Caches`, `~/Library/Preferences`, `~/Library/Fonts`, `~/Desktop`, etc.).
- **Windows**: queries the Windows Known Folder API (`SHGetKnownFolderPath` via `shell32.dll` / `CoTaskMemFree` via `ole32.dll`) with fallbacks to `USERPROFILE`, `APPDATA`, and `LOCALAPPDATA`.
- **WebAssembly (`js-wasm32`) / other targets**: no standard user directories exist; all functions return `None`.

## Directory Locations

| Function | Linux / Unix | macOS | Windows |
| --- | --- | --- | --- |
| `home_dir` | `$HOME` | `$HOME` | `{FOLDERID_Profile}` |
| `cache_dir` | `$XDG_CACHE_HOME` or `$HOME/.cache` | `$HOME/Library/Caches` | `{FOLDERID_LocalAppData}` |
| `config_dir` | `$XDG_CONFIG_HOME` or `$HOME/.config` | `$HOME/Library/Application Support` | `{FOLDERID_RoamingAppData}` |
| `config_local_dir` | `$XDG_CONFIG_HOME` or `$HOME/.config` | `$HOME/Library/Application Support` | `{FOLDERID_LocalAppData}` |
| `data_dir` | `$XDG_DATA_HOME` or `$HOME/.local/share` | `$HOME/Library/Application Support` | `{FOLDERID_RoamingAppData}` |
| `data_local_dir` | `$XDG_DATA_HOME` or `$HOME/.local/share` | `$HOME/Library/Application Support` | `{FOLDERID_LocalAppData}` |
| `executable_dir` | `$XDG_BIN_HOME` or `$HOME/.local/bin` | `None` | `None` |
| `preference_dir` | `$XDG_CONFIG_HOME` or `$HOME/.config` | `$HOME/Library/Preferences` | `{FOLDERID_RoamingAppData}` |
| `runtime_dir` | `$XDG_RUNTIME_DIR` | `None` | `None` |
| `state_dir` | `$XDG_STATE_HOME` or `$HOME/.local/state` | `None` | `None` |
| `audio_dir` | `XDG_MUSIC_DIR` | `$HOME/Music` | `{FOLDERID_Music}` |
| `desktop_dir` | `XDG_DESKTOP_DIR` | `$HOME/Desktop` | `{FOLDERID_Desktop}` |
| `document_dir` | `XDG_DOCUMENTS_DIR` | `$HOME/Documents` | `{FOLDERID_Documents}` |
| `download_dir` | `XDG_DOWNLOAD_DIR` | `$HOME/Downloads` | `{FOLDERID_Downloads}` |
| `font_dir` | `$XDG_DATA_HOME/fonts` or `$HOME/.local/share/fonts` | `$HOME/Library/Fonts` | `None` |
| `picture_dir` | `XDG_PICTURES_DIR` | `$HOME/Pictures` | `{FOLDERID_Pictures}` |
| `public_dir` | `XDG_PUBLICSHARE_DIR` | `$HOME/Public` | `{FOLDERID_Public}` |
| `template_dir` | `XDG_TEMPLATES_DIR` | `None` | `{FOLDERID_Templates}` |
| `video_dir` | `XDG_VIDEOS_DIR` | `$HOME/Movies` | `{FOLDERID_Videos}` |

## Usage

Add `dirs` to your `fero.toml`:

```toml
[dependencies]
dirs = "0.1.2"
```

```fero
fn main() {
    if let Some(config) = dirs::config_dir() {
        println!("Config dir: {}", config.display());
    }
    if let Some(cache) = dirs::cache_dir() {
        println!("Cache dir: {}", cache.display());
    }
}
```

## Documentation

API documentation is hosted on the [Fero Registry](https://fero-lang.github.io/registry/crates/dirs.html).

## License

MIT
