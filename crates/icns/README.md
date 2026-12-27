# icns

Pure-Fero Apple `.icns` icon container reader and writer for macOS.

Part of the official [fero-crates](https://github.com/fero-crates) ecosystem for the [Fero](https://github.com/fero-lang/fero) programming language.

## Usage

```fero
use icns::IcnsImage;
use image::{ColorType, Image, ImageFormat};

let img = Image::from_rgba_fill(64, 64, ColorType::Rgba8, [40, 120, 220, 255]);
let png = img.encode(ImageFormat::Png).unwrap();
let bytes = IcnsImage::from_png(&png).unwrap().encode().unwrap();
assert_eq!(IcnsImage::parse(&bytes).unwrap().chunks().len(), 7);
```

## License

MIT
