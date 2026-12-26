# crypto

Pure-Fero cryptography: SHA-2, HMAC, HKDF, AES-GCM, ChaCha20-Poly1305, X25519, Ed25519, P-256, P-384, RSA, and X.509.

Part of the official [fero-crates](https://github.com/fero-crates) ecosystem for the [Fero](https://github.com/fero-lang/fero) programming language.

## Usage

Add `crypto` to your `fero.toml`:

```toml
[dependencies]
crypto = "0.2.0"
```

To compile only a subset of primitives, disable default features and opt into the features you need:

```toml
[dependencies]
crypto = { version = "0.2.0", default-features = false, features = ["sha2", "aes-gcm"] }
```

## Quick Start

```fero
use crypto::{
    aead::{Aead, KeyInit, Payload},
    aes_gcm::Aes256Gcm,
    hmac::{Hmac, Mac},
    sha2::{Digest, Sha256},
};

fn main() {
    // Hash with SHA-256
    let digest = Sha256::digest(b"hello world");
    assert_eq!(digest.len(), 32);

    // Authenticate with HMAC-SHA256
    let tag = Hmac::<Sha256>::new_from_slice(b"secret-key")
        .unwrap()
        .chain_update(b"message")
        .finalize();
    assert!(Hmac::<Sha256>::new_from_slice(b"secret-key")
        .unwrap()
        .chain_update(b"message")
        .verify_slice(&tag)
        .is_ok());

    // Encrypt and authenticate with AES-256-GCM
    let cipher = Aes256Gcm::new_from_slice(&[7u8; 32]).unwrap();
    let nonce = [1u8; 12];
    let ct = cipher
        .encrypt(&nonce, Payload { msg: b"secret", aad: b"header" })
        .unwrap();
    let pt = cipher
        .decrypt(&nonce, Payload { msg: ct.as_slice(), aad: b"header" })
        .unwrap();
    assert_eq!(pt, b"secret");
}
```

## Features

All algorithm features are enabled by default (`default`):

- **Hashes**: `md5`, `sha1`, `sha2`
- **MACs & KDFs**: `hmac`, `hkdf` (enables `hmac`)
- **Symmetric & AEAD**: `aead`, `aes` (enables `aead`), `aes-gcm` (enables `aes`), `chacha20poly1305` (enables `aead`)
- **Asymmetric & Curves**: `x25519`, `ed25519`, `ec`, `p256`, `p384`, `rsa`
- **Encoding, Math & PKI**: `der`, `nat`, `x509`

With `default-features = false`, only `Digest` and `subtle` are compiled.

## Documentation

API documentation is hosted on the [Fero Registry](https://fero-lang.github.io/registry/crates/crypto.html).

## License

MIT
