# toml

TOML 1.0 parser, serializer, and ordered DOM with `serde` support.

Part of the official [fero-crates](https://github.com/fero-crates) ecosystem for the [Fero](https://github.com/fero-lang/fero) programming language.

Supports TOML 1.0 tables, arrays of tables (`[[items]]`), inline tables, dotted keys, basic/literal/multi-line strings, integers (decimal, hex, octal, binary), floats (`inf` and `nan`), and booleans.

## Usage

Add `toml` to your `fero.toml`:

```toml
[dependencies]
toml = "0.2"
```

### Serde serialization and deserialization

```fero
use serde::{Deserialize, Serialize};

#[derive(Serialize, Deserialize, Debug, PartialEq)]
struct Config {
    name: String,
    port: u16,
    tags: Vec<String>,
}

let text = r#"
name = "demo"
port = 8080
tags = ["web", "api"]
"#;

let cfg: Config = toml::from_str(text).unwrap();
let encoded = toml::to_string(&cfg).unwrap();
```

### Ordered DOM inspection

```fero
let table = toml::parse("name = \"demo\"\nport = 8080\n").unwrap();
assert_eq!(table.str("name"), Some("demo"));
for (key, value) in table.iter() {
    println!("{} = {}", key, value);
}
```

## Documentation

API documentation is hosted on the [Fero Registry](https://fero-lang.github.io/registry/crates/toml.html).

## License

MIT
