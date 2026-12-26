# tls

Pure-Fero async TLS 1.3 (RFC 8446) and TLS 1.2 (RFC 5246) client and server over `std::io::AsyncRead` and `std::io::AsyncWrite`.

Part of the official [fero-crates](https://github.com/fero-crates) ecosystem for the [Fero](https://github.com/fero-lang/fero) programming language.

## Features

- **TLS 1.3 & TLS 1.2**: `TLS_AES_128_GCM_SHA256`, `TLS_AES_256_GCM_SHA384`, `TLS_CHACHA20_POLY1305_SHA256`, plus TLS 1.2 ECDHE suites with extended master secret.
- **Key exchange & signatures**: X25519, P-256, and P-384 key exchange; ECDSA (P-256, P-384), Ed25519, and RSA (PSS and PKCS#1 v1.5) certificates.
- **Client & server support**: SNI, ALPN negotiation, mutual TLS (client certificates), and ticket-based session resumption with LRU session caching.
- **Native verification**: verifies server chains via `crypto::x509` using system roots (or platform verifiers on macOS and Windows), with custom root pool support.

## Installation

Add `tls` to your `fero.toml`:

```toml
[dependencies]
tls = "0.2.0"
```

## Quick Start

### Async TLS Client

```fero
use std::{
    io::{AsyncReadExt, AsyncWriteExt},
    net::TcpStream,
};

use tls::TlsConnector;

async fn main() -> std::io::Result<()> {
    let connector = TlsConnector::new()?;
    let stream = TcpStream::connect("example.com:443").await?;
    let mut tls = connector.connect("example.com", stream).await?;

    tls.write_all(b"GET / HTTP/1.0\r\nHost: example.com\r\n\r\n")
        .await?;
    let mut page = Vec::new();
    tls.read_to_end(&mut page).await?;
    println!("read {} bytes", page.len());
    Ok(())
}
```

### Async TLS Server

```fero
use std::{
    fs,
    io::{self, AsyncReadExt, AsyncWriteExt},
    net::TcpListener,
    task,
};

use tls::{Identity, TlsAcceptor};

async fn main() -> io::Result<()> {
    let cert = fs::read("server.pem")?;
    let key = fs::read("server.key")?;
    let identity = Identity::from_pkcs8(cert.as_slice(), key.as_slice())?;

    let mut builder = TlsAcceptor::builder(identity);
    builder.alpn_protocols(&["h2", "http/1.1"]);
    let acceptor = builder.build()?;

    let listener = TcpListener::bind("127.0.0.1:8443").await?;
    loop {
        let (stream, _) = listener.accept().await?;
        let acceptor = acceptor.clone();
        task::spawn(async move {
            let Ok(mut tls) = acceptor.accept(stream).await else {
                return;
            };
            let mut buf = [0u8; 1024];
            if let Ok(n) = tls.read(&mut buf).await {
                let _ = tls.write_all(&buf[..n]).await;
            }
            let _ = tls.shutdown().await;
        });
    }
}
```

See [`examples/`](examples/) for runnable client and self-contained loopback server examples:

```sh
fero run --example tls_server
fero run --example tls_client -- example.com
```

## Documentation

API documentation is hosted on the [Fero Registry](https://fero-lang.github.io/registry/crates/tls.html).

## License

MIT
