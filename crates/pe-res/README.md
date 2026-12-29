# pe-res

Pure-Fero Windows PE32/PE32+ `.ico` resource section (`.rsrc`) embedder.

Part of the official [fero-crates](https://github.com/fero-crates) ecosystem for the [Fero](https://github.com/fero-lang/fero) programming language.

## Usage

```fero,no_run
use pe_res::PeImage;

let exe = std::fs::read("target/app.exe").unwrap();
let ico = std::fs::read("assets/app.ico").unwrap();
let final_exe = PeImage::embed_icon(&exe, &ico).unwrap();
std::fs::write("target/app-icon.exe", final_exe).unwrap();
```

Resources the executable already has (manifest, version information) are kept; its first icon is replaced.

## License

MIT
