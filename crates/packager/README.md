# packager

Pure-Fero cross-platform application packager supporting Windows (`.msi`, `.zip`), macOS (`.dmg`, `.zip`), and Linux (`.deb`, `.rpm`, `.AppImage`, `.zip`).

Built strictly on top of reusable pure-Fero ecosystem crates (`ar`, `tar`, `cpio`, `cfb`, `cab`, `squashfs`, `hfsplus`, `udif`, `zip`, `ico`, `icns`, `macho-sign`, `pe-res`) with zero external packaging tool dependencies.

Part of the official [fero-crates](https://github.com/fero-crates) ecosystem for the [Fero](https://github.com/fero-lang/fero) programming language.

## Features

All six package features are enabled by default and are strictly additive:

- `deb`: Debian/Ubuntu `.deb` (`ar` + `tar` + gzip)
- `rpm`: Red Hat/Fedora `.rpm` v4 (`cpio` + gzip)
- `dmg`: macOS `.dmg` (`hfsplus` + `udif` + `icns` + `macho-sign`, including Universal2 `TargetArch::Universal`)
- `appimage`: Linux `.AppImage` Type 2 (`squashfs` + ELF runtime)
- `msi`: Windows `.msi` (`cfb` + `cab` + `ico` + `pe-res`)
- `zip`: Cross-platform portable `.zip` (`zip` + macOS `.app` bundle & signing + Windows PE icon embedding + Linux executable permissions)

## Usage

```fero
use packager::prelude::*;

let spec = PackageSpec::new("hello-app", "0.1.0", b"#!/bin/sh\necho hi\n".to_vec())
    .with_display_name("Hello App")
    .with_identifier("com.example.hello-app")
    .with_gui(true)
    .with_target_os(TargetOs::Linux)
    // Supply one high-res PNG or multiple hand-tuned pixel sizes (e.g. 16, 32, 1024):
    // .with_icon_pngs(vec![png_16, png_32, png_1024])
    .with_default_locale("en")
    .with_localization(
        "zh-CN",
        LocalizedMetadata::new()
            .with_name("你好应用")
            .with_description("纯 Fero 打包的示例应用"),
    )
    .add_resource("data/config.txt", b"mode=release\n".to_vec());

let deb = Packager::build(&spec, PackageFormat::Deb).unwrap();
let dmg = Packager::build(&spec, PackageFormat::Dmg).unwrap();
let msi = Packager::build(&spec, PackageFormat::Msi).unwrap();
let zip = Packager::build(&spec, PackageFormat::Zip).unwrap();
```

## License

MIT
