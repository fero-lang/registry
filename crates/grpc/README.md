# grpc

Pure-Fero async gRPC over HTTP/2 library with seamless [`http::Server`](https://github.com/fero-crates/http) / `http::Router` mounting, optional `gzip` compression, and `.proto` code generation built directly on [`protobuf::codegen`](https://github.com/fero-crates/protobuf).

## Highlights

- **Mount directly onto `http::Router` & `http::Server`**: Serve REST endpoints and gRPC services on the same port with one line (`grpc::Router::new().add_service(...).mount(&mut http_router)` or `service.mount(&mut http_router)`), or run standalone via `grpc::Server::builder()`.
- **100% reuses `protobuf::codegen`**: `grpc::codegen::Config` plugs `GrpcServiceGenerator` into `protobuf::codegen::ServiceGenerator` — zero duplicated `.proto` parser or message generator, zero external `protoc` required, and generated server traits use native `async fn`.
- **Ergonomic code-first builder**: When you don't need `.proto` codegen, `grpc::Service::builder("pkg.Svc").unary("Method", async |req| { ... }).build()` wires up typed RPC handlers in a few lines.
- **All 4 gRPC RPC modes**: Unary, Server Streaming, Client Streaming, and full-duplex Bidirectional Streaming over HTTP/2 (`h2` over TLS and `h2c` prior knowledge) with pull-based HTTP/2 backpressure.
- **Full gRPC wire compliance**: 5-byte Length-Prefixed framing, HTTP/2 Trailers (`grpc-status`, percent-encoded `grpc-message`, `grpc-status-details-bin`), ASCII & Base64 `*-bin` metadata, `grpc-timeout` deadlines (including streaming responses), message size limits, `gzip` compression (`compress`), and client/server `Interceptor` hooks.

## Quick Start

### 1. Generate Protobuf messages and gRPC stubs in `build.fr`

```toml
# fero.toml
[dependencies]
grpc = "0.1.0"
http = "0.2.1"
protobuf = "0.2.0"

[build-dependencies]
grpc = "0.1.0"
```

```fero
// build.fr
fn main() {
    grpc::codegen::Config::new()
        .include_dir("proto")
        .compile(&["helloworld.proto"])
        .unwrap();
}
```

### 2. Implement the generated native `async fn` trait & mount onto `http::Router`

```fero
#[path = "$OUT_DIR/helloworld.fr"]
mod helloworld;

use grpc::prelude::*;
use helloworld::{HelloReply, HelloRequest, greeter_server};

struct MyGreeter;

impl greeter_server::Greeter for MyGreeter {
    async fn say_hello(
        &self,
        req: Request<HelloRequest>,
    ) -> Result<Response<HelloReply>, Status> {
        Ok(Response::new(HelloReply {
            message: format!("Hello, {}!", req.into_inner().name),
        }))
    }
}

async fn serve() -> std::io::Result<()> {
    let mut router = http::Router::new();
    router.route("GET /health", async |_req| http::Response::from_string("ok"));

    grpc::Router::new()
        .add_service(
            greeter_server::GreeterServer::new(MyGreeter)
                .send_compressed(CompressionEncoding::Gzip),
        )
        .mount(&mut router);

    http::Server::bind("127.0.0.1:8080")
        .await?
        .protocols(grpc::h2c_protocols())
        .serve(move |req| {
            let r = router.clone();
            async move { r.handle(req).await }
        })
        .await
}
```

### 3. Or build a code-first gRPC service without `.proto`

```fero
let greeter = grpc::Service::builder("example.Greeter")
    .unary("SayHello", async |req: Request<GreetRequest>| {
        Ok(Response::new(GreetReply {
            message: format!("Hello, {}!", req.into_inner().name),
        }))
    })
    .build();
greeter.mount(&mut router);
```

### 4. Call with the generated async client

```fero
let client = helloworld::greeter_client::GreeterClient::connect("http://127.0.0.1:8080")?
    .send_compressed(CompressionEncoding::Gzip);
let reply = client
    .say_hello(Request::new(HelloRequest { name: "Fero".to_string() }))
    .await?;
println!("{}", reply.into_inner().message);
```

## Features

| Feature | Default | Description |
| --- | --- | --- |
| `codegen` | Yes | Enables `grpc::codegen` (reusing `protobuf::codegen::ServiceGenerator`) and `grpc-gen` CLI. |
| `gzip` | Yes | Enables `gzip` message compression via `compress`. |

## License

MIT
