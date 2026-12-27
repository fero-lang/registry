# macho-sign

Pure-Fero Mach-O 64-bit ad-hoc SHA-256 code signer for macOS (Apple Silicon & Intel).

Part of the official [fero-crates](https://github.com/fero-crates) ecosystem for the [Fero](https://github.com/fero-lang/fero) programming language.

## Usage

```fero,no_run
use macho_sign::MachoSigner;

let raw = std::fs::read("target/my-app").unwrap();
if MachoSigner::is_macho64(&raw) {
    let signed = MachoSigner::adhoc_sign(&raw, "com.example.my-app").unwrap();
    std::fs::write("target/my-app-signed", signed).unwrap();
}
```

## License

MIT
