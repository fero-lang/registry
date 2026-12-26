# image

Pure-Fero image decoding, encoding, pixel manipulation, color conversion, and resizing library with zero C dependencies.

## Supported Formats

| Format | Decode | Encode | Notes |
|---|---|---|---|
| **PNG** | Yes | Yes | 1/2/4/8/16-bit, Gray, GrayAlpha, RGB, RGBA, Indexed (`PLTE` + `tRNS`), all 5 filters, Adam7 interlacing, CRC-32 validation |
| **JPEG** | Yes | Yes | Baseline (`SOF0`) & Progressive (`SOF2`) decoding; Baseline DCT encoding with configurable quality |
| **HDR** | Yes | Yes | Radiance RGBE (`.hdr`) floating-point decoding & encoding |
| **OpenEXR** | Yes | Yes | Scanline `NO_COMPRESSION` / `RLE` / `ZIPS` / `ZIP`, `HALF` (`f16`) / `FLOAT` / `UINT` |
| **WebP** | Yes | Yes | Lossless `VP8L` (RFC 9649) decoding (all 4 transforms, color cache & LZ77) and uncompressed lossless encoding |
| **QOI** | Yes | Yes | Fast lossless RGB & RGBA (Quite OK Image Format) |
| **BMP** | Yes | Yes | 24-bit RGB & 32-bit BGRA, top-down & bottom-up |
| **TGA** | Yes | Yes | Uncompressed & RLE, 8/24/32-bit |
| **PPM / PGM** | Yes | Yes | Binary P5 (grayscale) & P6 (RGB) |

Also includes sRGB/linear color conversion (`Color::srgb_to_linear`, `Color::linear_to_srgb`), resizing (`Nearest`, `Triangle`, `CatmullRom`), mipmap chain generation, crop/flip/rotate, and alpha compositing.

## Quick Example

```fero
use image::{ColorType, FilterType, Image, ImageFormat};

let mut img = Image::new(64, 64, ColorType::Rgba8);
img.put_pixel_rgba(10, 20, [255, 128, 0, 255]);
let resized = img.resize(32, 32, FilterType::Triangle);
let png_bytes = resized.encode(ImageFormat::Png).unwrap();
let decoded = Image::from_memory(&png_bytes).unwrap();
assert_eq!(decoded.dimensions(), (32, 32));
```

## Examples

Run the included format conversion and HDR tone-mapping examples:

```sh
fero run --example convert_and_resize
fero run --example hdr_tonemap
```

## Feature Flags

All codecs are enabled by default (`default = ["png", "jpeg", "webp", "exr", "hdr", "qoi", "bmp", "tga", "ppm"]`). Enabling `exr` automatically enables `hdr` for `ExrImage::to_hdr_image`. Disabling `png` and `exr` drops the optional `compress` and `crc32` dependencies completely:

```toml
[dependencies]
image = { version = "0.3.0", default-features = false, features = ["qoi", "jpeg", "webp"] }
```

## License

MIT
