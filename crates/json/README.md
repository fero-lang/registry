# json

JSON parser, serializer, streaming reader/writer, `json!` macro, and `Value` DOM for [Fero](https://github.com/fero-lang/fero), built on `serde`.

Part of the official [fero-crates](https://github.com/fero-crates) ecosystem.

## Installation

Add `json` (and `serde` for derive macros) to your `fero.toml`:

```toml
[dependencies]
json = "0.1.7"
serde = "0.1.6"
```

## Quick Start

### Typed Serialization & Deserialization

```fero
use serde::{Deserialize, Serialize};

#[derive(Serialize, Deserialize, Debug, PartialEq)]
struct Point {
    x: i32,
    y: f64,
}

fn main() {
    let p = Point { x: 1, y: 2.5 };
    let text = json::to_string(&p).unwrap();
    assert_eq!(text.as_str(), "{\"x\":1,\"y\":2.5}");

    let back: Point = json::from_str(text.as_str()).unwrap();
    assert_eq!(back, p);
}
```

### Dynamic `Value`, `json!` Macro, and JSON Pointer

```fero
use json::json;

fn main() {
    let v = json!({
        "name": "Ada",
        "scores": [10, 20, 30],
        "active": true,
    });
    assert_eq!(v["name"].as_str(), Some("Ada"));
    assert_eq!(v.pointer("/scores/1").and_then(|x| x.as_i64()), Some(20));
}
```

### Streaming & Formatting

- `json::to_string_pretty` / `json::to_writer_pretty` / `PrettyFormatter` for indented output
- `json::from_reader` and `json::Deserializer::into_iter` (`StreamDeserializer`) for streaming inputs
- Zero-copy deserialization of `&'de str` and `#[serde(borrow)] Cow<'de, str>` from `from_str` / `from_slice`

## Running the Example

```sh
fero run --example basic
```

## Documentation

API documentation is hosted on the [Fero Registry](https://fero-lang.github.io/registry/crates/json.html).

## License

MIT
