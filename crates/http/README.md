# http

Async HTTP/1.1 and HTTP/2 client and server.

Part of the official [fero-crates](https://github.com/fero-crates) ecosystem for the [Fero](https://github.com/fero-lang/fero) programming language.

## Usage

Add `http` to your `fero.toml`:

```toml
[dependencies]
http = "0.2.1"
```

### Client

```fero
async fn main() -> Result<(), http::Error> {
    let body = http::get("https://example.com").await?.text().await?;
    println!("{}", body);
    Ok(())
}
```

### Server & Router

```fero
use http::{Request, Response, Router, Server};

async fn main() -> std::io::Result<()> {
    let mut router = Router::new();
    router.route("GET /hello/{name}", async |req: Request| {
        let name = req.path_value("name").unwrap_or("world");
        Response::from_string(format!("Hello, {}!", name))
    });

    let server = Server::bind("127.0.0.1:8080").await?;
    println!("listening on http://{}", server.local_addr());
    server
        .serve(move |req: Request| {
            let router = router.clone();
            async move { router.handle(req).await }
        })
        .await
}
```

## Features

- `json` *(enabled by default)*: enables JSON request and response helpers (`Request::json`, `Response::json`, `Response::from_json`, `RequestBuilder::json`) via `json` and `serde`. Disable default features (`default-features = false`) for transport-only consumers.

## Examples

```sh
fero run --example server
fero run --example client -- http://127.0.0.1:8080/
```

## Documentation

API documentation is hosted on the [Fero Registry](https://fero-lang.github.io/registry/crates/http.html).

## License

MIT
