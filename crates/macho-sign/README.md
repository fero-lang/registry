# macho-sign

Pure-Fero Mach-O 64-bit and Universal2 (Fat) ad-hoc SHA-256 code signer for macOS (Apple Silicon & Intel).

Part of the official [fero-crates](https://github.com/fero-crates) ecosystem for the [Fero](https://github.com/fero-lang/fero) programming language.

## Usage

```fero,no_run
use macho_sign::MachoSigner;

let raw = std::fs::read("target/my-app").unwrap();
if MachoSigner::is_macho(&raw) {
    let signed = MachoSigner::adhoc_sign(&raw, "com.example.my-app").unwrap();
    std::fs::write("target/my-app-signed", signed).unwrap();
}

// Combine x86_64 and arm64 slices into a Universal2 binary and sign both slices
let x64 = std::fs::read("target/macos-x64/my-app").unwrap();
let arm64 = std::fs::read("target/macos-arm64/my-app").unwrap();
let fat = MachoSigner::build_universal(&[x64.as_slice(), arm64.as_slice()]).unwrap();
let signed_fat = MachoSigner::adhoc_sign(&fat, "com.example.my-app").unwrap();
```

## License

MIT
