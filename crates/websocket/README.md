# websocket

Async RFC 6455 WebSocket client and server over TCP and TLS.

Part of the official [fero-crates](https://github.com/fero-crates) ecosystem for the [Fero](https://github.com/fero-lang/fero) programming language.

## Features

- Full RFC 6455 client and server opening handshakes over `ws://` (TCP) and `wss://` (TLS)
- Generic `WebSocket<S>` over any `AsyncRead + AsyncWrite + Unpin` transport
- Automatic message fragmentation reassembly and interleaved control frame handling
- Automatic Pong replies to Ping frames (configurable) and Close handshake support
- Strict protocol validation (masking rules, reserved bits, control frame limits, UTF-8)
- Configurable frame and message size limits
- Server header inspection, subprotocol negotiation, and handshake rejection via `accept_hdr`

## Usage

Add `websocket` to your `fero.toml`:

```toml
[dependencies]
websocket = "0.1.0"
```

### Client

```fero
use websocket::{Message, connect};

async fn run_client() -> Result<(), websocket::Error> {
    let (mut ws, _resp) = connect("wss://echo.example.com/ws").await?;
    ws.send_text("hello").await?;
    if let Some(Message::Text(reply)) = ws.read().await? {
        println!("received: {}", reply);
    }
    ws.close(None).await?;
    Ok(())
}
```

### Server

```fero
use std::net::TcpListener;
use websocket::{Message, accept};

async fn run_server() -> Result<(), websocket::Error> {
    let listener = TcpListener::bind("127.0.0.1:8080").await?;
    loop {
        let (stream, _) = listener.accept().await?;
        std::task::spawn(async move {
            if let Ok(mut ws) = accept(stream).await {
                while let Ok(Some(msg)) = ws.read().await {
                    match msg {
                        Message::Text(text) => {
                            let _ = ws.send_text(text.as_str()).await;
                        }
                        Message::Binary(data) => {
                            let _ = ws.send_binary(data.as_slice()).await;
                        }
                        Message::Close(_) => break,
                        _ => {}
                    }
                }
            }
        });
    }
}
```

## Documentation

API documentation is hosted on the [Fero Registry](https://fero-lang.github.io/registry/crates/websocket.html).

## License

MIT
