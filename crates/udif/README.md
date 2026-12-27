# udif

Pure-Fero macOS UDIF (`.dmg`) UDZO zlib-compressed disk image encoder.

Part of the official [fero-crates](https://github.com/fero-crates) ecosystem for the [Fero](https://github.com/fero-lang/fero) programming language.

## Usage

```fero
use udif::UdifImage;

let raw = vec![0u8; 65536];
let dmg = UdifImage::encode_dmg(&raw).unwrap();
assert_eq!(&dmg[dmg.len() - 512..dmg.len() - 508], b"koly");
```

## License

MIT
