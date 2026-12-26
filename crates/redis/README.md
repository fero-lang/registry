# redis

An async-first Redis and Valkey client for Fero built natively on Fero's async `std::net` runtime.

## Highlights

- **RESP2 & RESP3**: Full streaming encoder/decoder supporting `HELLO 3`, booleans, doubles, maps, sets, verbatim strings, big numbers, attributes, and out-of-band push frames.
- **Three connection modes**:
  - `Connection` — dedicated async connection for blocking commands (`BLPOP`/`BRPOP`) and `WATCH`/`MULTI`/`EXEC`.
  - `MultiplexedConnection` — cheap-to-clone concurrent connection multiplexing many callers onto one TCP/TLS socket.
  - `Pool` / `PooledConnection` — built-in bounded async connection pool with RAII auto-return and optional health checks.
- **Redis Cluster**: `ClusterClient` / `ClusterConnection` with CRC16-CCITT hash slots (`0..16384`), `{hash_tag}` support, `CLUSTER SLOTS` topology discovery, and automatic `MOVED` / `ASK` / `TRYAGAIN` recovery.
- **Rich command & workflow support**: Typed `Commands` trait (Strings, Keys, Hashes, Lists, Sets, Sorted Sets, Streams, Server), generic `cmd()` builder, `Pipeline` + `.atomic()` (`MULTI`/`EXEC`), `Script` (`EVALSHA` with automatic `NOSCRIPT` fallback to `EVAL`), and `PubSub`.
- **TLS & optional JSON**: `rediss://` TLS enabled by default (`tls` feature); opt-in `json` feature provides `Json<T>` for direct `serde` struct storage.

## Quick Start

Add `redis` to `fero.toml`:

```toml
[dependencies]
redis = "0.1"
```

Standalone example:

```fero
use redis::prelude::*;

async fn main() -> RedisResult<()> {
    let client = Client::open("redis://127.0.0.1:6379/")?;
    let mut conn = client.get_connection().await?;

    conn.set_ex("greeting", "hello fero", 60).await?;
    let val: String = conn.get("greeting").await?;
    println!("{}", val);

    let replies = pipe()
        .atomic()
        .set("counter", 10)
        .incr("counter", 5)
        .get("counter")
        .query(&mut conn)
        .await?;
    println!("{:?}", replies);
    Ok(())
}
```

Cluster example:

```fero
use redis::{Commands, RedisResult, cluster::ClusterClient};

async fn main() -> RedisResult<()> {
    let cluster = ClusterClient::open(&[
        "redis://127.0.0.1:7000/",
        "redis://127.0.0.1:7001/",
    ])?;
    let mut conn = cluster.get_connection().await?;
    conn.set("{user:42}:name", "alice").await?;
    let name: String = conn.get("{user:42}:name").await?;
    println!("{}", name);
    Ok(())
}
```

## Features

| Feature | Default | Description |
| :--- | :---: | :--- |
| `tls` | Yes | Enables `rediss://` TLS connections via the `tls` crate |
| `json` | No | Enables `Json<T>` wrapper using `serde` and `json` |

## License

MIT
