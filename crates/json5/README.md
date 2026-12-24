# json5

JSON5 parser, serializer, and ordered DOM with serde support.

Part of the official [fero-crates](https://github.com/fero-crates) ecosystem for the [Fero](https://github.com/fero-lang/fero) programming language.

[JSON5](https://json5.org) is JSON for people: comments, trailing commas, unquoted keys, single quotes, hexadecimal numbers, `Infinity` and `NaN`.

## Usage

Add `json5` to your `fero.toml`:

```toml
[dependencies]
json5 = "0.1"
```

```fero
use serde::Deserialize;

#[derive(Deserialize)]
struct Config {
    name: String,
    port: u16,
}

let cfg: Config = json5::from_str("{ name: 'demo', port: 0x1F90, /* 8080 */ }").unwrap();
```

## Documentation

API documentation is hosted on the [Fero Registry](https://fero-lang.github.io/registry/crates/json5.html).

## License

MIT
