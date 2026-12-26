# msgpack

Pure-Fero MessagePack binary serializer, deserializer, streaming reader/writer, and dynamic `Value` DOM with `serde` support.

## Features

- Full [MessagePack specification](https://github.com/msgpack/msgpack/blob/master/spec.md): fixint/int/uint (minimal compact encoding), float32/64, str, bin, array, map, ext, and standard Timestamp (`ext type = -1`, 32/64/96-bit).
- `serde` integration with both **named (map)** and **compact (array)** struct serialization, and automatic decoding of both forms.
- Zero-copy deserialization for `&'de str` and `Bytes<'de>` from byte slices.
- Streaming `Serializer` and `StreamDeserializer` over any `std::io::Write` / `std::io::Read`.
- Dynamic `Value` DOM preserving arbitrary non-string map keys, exact `i64`/`u64` integers, binary payloads, and extensions, plus direct `to_value` / `from_value`.
- Recursion depth limiting and bounded pre-allocation against untrusted inputs.
- Optional `chrono` feature for `Timestamp` <-> `chrono::DateTime<chrono::Utc>` conversions.

## Quick Start

```fero
use msgpack::{ByteBuf, Timestamp};
use serde::{Deserialize, Serialize};

#[derive(Serialize, Deserialize, Debug, PartialEq)]
struct Event {
    id: u64,
    kind: String,
    payload: ByteBuf,
    at: Timestamp,
}

let ev = Event {
    id: 42,
    kind: "click".to_string(),
    payload: ByteBuf::from(vec![0xde, 0xad, 0xbe, 0xef]),
    at: Timestamp::new(1_700_000_000, 500_000_000).unwrap(),
};

let bytes = msgpack::to_vec(&ev).unwrap();
let decoded: Event = msgpack::from_slice(bytes.as_slice()).unwrap();
assert_eq!(decoded, ev);
```

## License

MIT
