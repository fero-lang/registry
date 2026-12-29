# protobuf

Pure-Fero Protocol Buffers (`proto2` and `proto3`) library with zero external `protoc` dependency.

## Installation

Add `protobuf` to your `fero.toml`:

```toml
[dependencies]
protobuf = "0.2.0"
```

Optional features (`json`, `serde`, `chrono`) can be enabled as needed:

```toml
[dependencies]
protobuf = { version = "0.2.0", features = ["json", "serde", "chrono"] }
```

## Features

- **Wire Codec (`wire`)**: Base-128 varints, ZigZag (`sint32`/`sint64`), fixed-width little-endian, length-delimited framing, legacy group skipping, configurable recursion limits, and `UnknownFields` preservation.
- **Code-First Derive Macros**: Built-in `#[derive(Message)]`, `#[derive(Oneof)]`, and `#[derive(Enumeration)]` with compile-time tag collision and reserved-range checks.
- **Well-Known Types (`wkt`)**: `Timestamp` (with RFC 3339), `Duration`, `Any`, `Empty`, `FieldMask`, `Struct`/`Value`/`ListValue`, and scalar wrappers.
- **Pure-Fero `.proto` Parser & Runtime Reflection (`schema`, default)**: Parses `.proto` files (and transitive `import`s) directly into `FileDescriptorSet` without `protoc` — and also decodes binary `FileDescriptorSet` blobs from `protoc` / `buf`. Includes `DynamicMessage` for schema-driven runtime encoding/decoding.
- **Build-Time Codegen (`codegen`, default)**: Call `protobuf::codegen::Config` inside `build.fr` to generate `.fr` modules into `$OUT_DIR` (loaded via `#[path = "$OUT_DIR/<package>.fr"] mod ...;`).
- **Optional Features**: `json` (Proto3 canonical JSON / ProtoJSON), `serde` (WKT serialization), and `chrono` (`Timestamp` <-> `chrono::DateTime<chrono::Utc>`).

## Limits

- Proto2 groups and files with an `edition` are not supported; they give an error. Extensions are read over.
- Proto2 `[default = ...]` values are not applied; the generated doc comments name them.
- An enum value that the reader does not know becomes the default value and is lost when the message is written again, unless the enum has a variant for it: `#[proto(unknown)] Unrecognized(i32)` in derived enums, `Config::open_enums(true)` or `protobuf-gen --open-enums` in generated ones. `DynamicMessage` always keeps the number.

## Quick Start

```fero
use protobuf::prelude::*;

#[derive(Message, Default, Debug, PartialEq)]
struct Person {
    #[proto(tag = 1)]
    name: String,
    #[proto(tag = 2, sint32)]
    age: i32,
    #[proto(tag = 3)]
    emails: Vec<String>,
}

let p = Person {
    name: "Alice".to_string(),
    age: 30,
    emails: vec!["alice@example.com".to_string()],
};
let bytes = p.encode_to_vec();
let decoded = Person::decode(bytes.as_slice()).unwrap();
assert_eq!(decoded, p);
```

## Documentation

API documentation is hosted on the [Fero Registry](https://fero-lang.github.io/registry/crates/protobuf.html).

## License

MIT
