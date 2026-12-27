# squashfs

Pure-Fero SquashFS v4.0 (little-endian, gzip-compressed) read-only filesystem image builder.

Part of the official [fero-crates](https://github.com/fero-crates) ecosystem for the [Fero](https://github.com/fero-lang/fero) programming language.

## Usage

```fero
use squashfs::SquashFsBuilder;

let mut sq = SquashFsBuilder::new();
sq.add_file("usr/bin/app", 0o755, b"#!/bin/sh\n".to_vec()).unwrap();
let img = sq.finish().unwrap();
assert_eq!(&img[0..4], b"hsqs");
```

## License

MIT
