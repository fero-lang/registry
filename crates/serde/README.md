# serde

Generic serialization and deserialization framework for [Fero](https://github.com/fero-lang/fero), with `'de` lifetimes, zero-copy deserialization, and `#[derive(Serialize, Deserialize)]` macros.

Part of the official [fero-crates](https://github.com/fero-crates) ecosystem.

## Installation

Add `serde` (and a data format crate such as `json`) to your `fero.toml`:

```toml
[dependencies]
serde = "0.1.6"
json = "0.1.7"
```

## Quick Start

```fero
use serde::{Deserialize, Serialize};

#[derive(Serialize, Deserialize, Debug, PartialEq)]
#[serde(rename_all = "camelCase", deny_unknown_fields)]
struct User {
    user_id: u64,
    #[serde(rename = "name")]
    display_name: String,
    #[serde(skip_serializing_if = "Option::is_none")]
    nick_name: Option<String>,
    #[serde(default)]
    login_count: u32,
}

fn main() {
    let user = User {
        user_id: 7,
        display_name: "Ada".to_string(),
        nick_name: None,
        login_count: 3,
    };
    let encoded = json::to_string(&user).unwrap();
    let decoded: User = json::from_str(encoded.as_str()).unwrap();
    assert_eq!(decoded, user);
}
```

## Supported `#[serde(...)]` Attributes

- **Container (struct / enum)**:
  - `rename_all = "..."`: `lowercase`, `UPPERCASE`, `PascalCase`, `camelCase`, `snake_case`, `SCREAMING_SNAKE_CASE`, `kebab-case`, `SCREAMING-KEBAB-CASE`
    (on an enum: for the names of the variants)
  - `rename_all_fields = "..."` (enum: for the fields of its variants)
  - `rename = "name"`
  - `deny_unknown_fields`
  - `default` / `default = "path"` (struct)
  - Enum representations: externally tagged (default), `tag = "t"` (internally tagged), `tag = "t", content = "c"` (adjacently tagged), and `untagged`
- **Field**:
  - `rename = "name"`
  - `skip`, `skip_serializing`, `skip_deserializing`
  - `default`, `default = "path"`
  - `skip_serializing_if = "path"`
  - `borrow`, `borrow = "'a"` (zero-copy `Cow<'a, str>` and `Cow<'a, [u8]>`)
- **Variant**:
  - `rename = "name"`
  - `rename_all = "..."` (for its fields)
  - `skip`, `skip_serializing`, `skip_deserializing`

An attribute at a place where it means nothing is a compile error.

## Running the Example

Run the self-contained example demonstrating derives, attributes, enum representations, and a custom `Serializer` implementation:

```sh
fero run --example basic
```

## Documentation

API documentation is hosted on the [Fero Registry](https://fero-lang.github.io/registry/crates/serde.html).

## License

MIT
