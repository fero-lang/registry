# image

Pure-Fero image decoding, encoding, pixel manipulation, color conversion, and resizing library with zero C dependencies.

## Supported Formats

| Format | Decode | Encode | Notes |
|---|---|---|---|
| **PNG** | Yes | Yes | 1/2/4/8/16-bit, Gray, GrayAlpha, RGB, RGBA, Indexed (`PLTE` + `tRNS`), all 5 filters, Adam7 interlacing, CRC-32 validation |
| **JPEG** | Yes | Yes | Baseline (`SOF0`) & Progressive (`SOF2`) decoding; Baseline DCT encoding with configurable quality |
| **HDR** | Yes | Yes | Radiance RGBE (`.hdr`) floating-point decoding & encoding |
| **OpenEXR** | Yes | Yes | Scanline `NO_COMPRESSION` / `RLE` / `ZIPS` / `ZIP`, `HALF` (`f16`) / `FLOAT` / `UINT` |
| **WebP** | Yes | Yes | Lossless `VP8L` (RFC 9649) with all 4 spatial transforms, color cache & LZ77 |
| **QOI** | Yes | Yes | Fast lossless RGB & RGBA (Quite OK Image Format) |
| **BMP** | Yes | Yes | 24-bit RGB & 32-bit BGRA, top-down & bottom-up |
| **TGA** | Yes | Yes | Uncompressed & RLE, 8/24/32-bit |
| **PPM / PGM** | Yes | Yes | Binary P5 (grayscale) & P6 (RGB) |

Also includes sRGB/linear color conversion (`Color::to_linear`, `Color::to_srgb`), resizing (`Nearest`, `Triangle`, `CatmullRom`, `Lanczos3`), mipmap chain generation, crop/flip/rotate, and alpha compositing.

## Quick Example

```fero
use image::{ColorType, FilterType, Image, ImageFormat};

let mut img = Image::new(64, 64, ColorType::Rgba8);
img.put_pixel_rgba(10, 20, [255, 128, 0, 255]);
let resized = img.resize(32, 32, FilterType::Triangle);
let png_bytes = resized.encode(ImageFormat::Png).unwrap();
let decoded = image::load_from_memory(&png_bytes).unwrap();
assert_eq!(decoded.dimensions(), (32, 32));
```

## License

MIT

## Feature Flags

All codecs are enabled by default (`default = ["png", "jpeg", "webp", "exr", "hdr", "qoi", "bmp", "tga", "ppm"]`). Disabling `png` and `exr` drops the optional `compress` and `crc32` dependencies completely:

```toml
[dependencies]
image = { version = "0.2.1", default-features = false, features = ["qoi", "jpeg", "webp"] }
```
