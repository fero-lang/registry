# csv

RFC 4180 CSV reader and writer with `serde` support.

Part of the official [fero-crates](https://github.com/fero-crates) ecosystem for the [Fero](https://github.com/fero-lang/fero) programming language.

## Features

- Streaming `Reader` and `Writer` over any `std::io::Read` / `std::io::Write`.
- Configurable via `ReaderBuilder` and `WriterBuilder` (custom delimiters, quoting/escaping, comments, trimming, terminators, flexible record lengths).
- `StringRecord` (validated UTF-8) and `ByteRecord` (arbitrary bytes) with reusable record buffers and accurate byte/line/record `Position` tracking.
- `serde` serialization and deserialization by header name or position, including zero-copy borrowing (`&'de str` and `&'de [u8]`) directly from records.

## Usage

Add `csv` to your `fero.toml`:

```toml
[dependencies]
csv = "0.1.6"
```

## Quick Start

```fero
use csv::{Reader, Writer};
use serde::{Deserialize, Serialize};

#[derive(Debug, Serialize, Deserialize, PartialEq)]
struct City {
    name: String,
    population: Option<u64>,
}

fn main() -> Result<(), csv::Error> {
    let data = "name,population\nBoston,4628910\nAtlantis,\n";
    let mut rdr = Reader::from_reader(data.as_bytes());
    let mut cities = Vec::new();
    for result in rdr.deserialize::<City>() {
        cities.push(result?);
    }

    let mut wtr = Writer::from_writer(Vec::new());
    for city in cities.iter() {
        wtr.serialize(city)?;
    }
    let out = String::from_utf8(wtr.into_inner()?).unwrap();
    assert_eq!(out, data);
    Ok(())
}
```

See [examples/basic.fr](examples/basic.fr) for a complete runnable example including custom delimiters, comments, and whitespace trimming.

## Documentation

API documentation is hosted on the [Fero Registry](https://fero-lang.github.io/registry/crates/csv.html).

## License

MIT
