# hfsplus

Pure-Fero read-only HFS+ filesystem volume image builder (Apple TN1150).

Part of the official [fero-crates](https://github.com/fero-crates) ecosystem for the [Fero](https://github.com/fero-lang/fero) programming language.

## Usage

```fero
use hfsplus::HfsPlusBuilder;

let mut hfs = HfsPlusBuilder::new("MyApp");
hfs.add_file("MyApp.app/Contents/PkgInfo", 0o644, b"APPL????".to_vec()).unwrap();
hfs.add_symlink("Applications", "/Applications").unwrap();
let raw = hfs.finish().unwrap();
assert_eq!(&raw[1024..1026], b"H+");
```

## License

MIT
