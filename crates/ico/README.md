# ico

Pure-Fero Windows `.ico` icon container reader and writer with multi-resolution PNG-in-ICO support.

Part of the official [fero-crates](https://github.com/fero-crates) ecosystem for the [Fero](https://github.com/fero-lang/fero) programming language.

## Usage

```fero
use ico::IcoImage;
use image::{ColorType, Image, ImageFormat};

let img = Image::from_rgba_fill(64, 64, ColorType::Rgba8, [40, 120, 220, 255]);
let png = img.encode(ImageFormat::Png).unwrap();
let bytes = IcoImage::from_png(&png).unwrap().encode().unwrap();
assert_eq!(IcoImage::parse(&bytes).unwrap().entries().len(), 4);
```

## License

MIT
