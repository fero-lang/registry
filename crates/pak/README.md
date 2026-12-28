# pak

Pure-Fero customizable binary asset pack (`.pak`) archive engine for games and rich desktop apps.

Unlike standard `.zip` archives, `pak` lets every application define its own private binary format (custom 8-byte magic, user format version, payload alignment, per-entry asset `kind`/`flags`, and optional seekable stream transforms) while retaining ZIP-style O(1) central-directory indexing and zero-copy streaming `Read + Seek`.

## Features

- **Customizable Private Format (`PakFormat`)**: Configure an 8-byte magic header, application-defined `user_version`, and power-of-two payload alignment (`1..=65536` bytes).
- **O(1) Indexed Lookup & 64-bit Offsets**: Opening a disk archive reads only the 32-byte header and trailing central directory—never scanning or loading entry payloads up front, with no 4 GiB size limit.
- **Seekable Stream Transforms (`Transform` + `XorTransform`)**: Attach a position-dependent transform (built-in keyed SplitMix64 XOR stream or your own CTR cipher) to obfuscate/encrypt the central directory and payloads while keeping O(1) random `Seek` on streaming entries.
- **Zero-Copy Streaming (`EntryReader: Read + Seek + Send`)**: `Compression::Store` entries stream directly from bounded `[offset, offset + len)` file slices (decoding transforms on the fly), ready to pass directly into `audio::SoundStream::from_reader`.
- **Per-Entry Compression & Custom Metadata**: Mix `Compression::Store` (e.g. QOA/FLAC audio) and `Compression::Deflate` (configs, localization, raw RGBA textures) with application-defined `kind: u8` and `flags: u16` tags.
- **Multi-Pack Overlays (`PakSet`)**: Mount `base.pak` + `dlc.pak` + `patch.pak` in priority order with automatic deduplicated lookup and virtual directory queries.
- **Integrity, Path Safety & Cross-Platform**: IEEE CRC-32 checksums on both the central directory and every entry payload, strict path traversal protection, and full support for Linux, macOS, Windows, and `js-wasm32`.

## Quick Start

```fero
use std::io::{Read, Seek, SeekFrom};
use pak::{EntryOptions, PakArchive, PakFormat, PakWriter, XorTransform};

// Define a private asset pack format for your game
let format = PakFormat::new([b'M', b'Y', b'G', b'M', b'P', b'K', b'0', b'1'])
    .with_user_version(2)
    .with_alignment(16);
let cipher = XorTransform::new(b"my-game-pack-key");

let mut writer = PakWriter::in_memory_with_format(format).with_transform(cipher.clone());
writer.add_bytes("data/config.json5", b"{ difficulty: 2 }").unwrap();
writer
    .add_with_options(
        "audio/theme.qoa",
        b"qoaf_streaming_payload",
        EntryOptions::stored().with_kind(2),
    )
    .unwrap();
let pak_bytes = writer.finish_bytes().unwrap();

let archive = PakArchive::from_bytes_with_transform(pak_bytes, format, cipher).unwrap();
assert_eq!(archive.read_string("data/config.json5").unwrap(), "{ difficulty: 2 }");

// Random-access streaming still works even with the stream transform enabled!
let mut stream = archive.open_stream("audio/theme.qoa").unwrap();
stream.seek(SeekFrom::Start(5)).unwrap();
let mut tail = String::new();
stream.read_to_string(&mut tail).unwrap();
assert_eq!(tail, "streaming_payload");
```

## Example

```sh
fero run --example custom_pak
```

## Feature Flags

- `deflate` (enabled by default): Enables `Compression::Deflate` via `compress`. Disable with `default-features = false` for zero-compression `Store`-only builds.

## License

MIT
