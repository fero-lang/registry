# chrono

Date, time, timezone, duration, and RFC 3339 / strftime formatting.

Part of the official [fero-crates](https://github.com/fero-crates) ecosystem for the [Fero](https://github.com/fero-lang/fero) programming language.

## Usage

Add `chrono` to your `fero.toml`:

```toml
[dependencies]
chrono = "0.2.0"
```

```fero
use chrono::prelude::*;

fn main() {
    let t = Utc.with_ymd_and_hms(2024, 5, 6, 7, 8, 9).unwrap();
    println!("RFC 3339: {}", t.to_rfc3339());
    println!("Formatted: {}", t.format("%Y-%m-%d %H:%M"));

    let tokyo = FixedOffset::east_opt(9 * 3600).unwrap();
    println!("Tokyo: {}", t.with_timezone(&tokyo));

    let parsed = DateTime::parse_from_rfc3339("2024-05-06T16:08:09+09:00").unwrap();
    assert_eq!(parsed, t);
}
```

## Features

- `serde` *(enabled by default)*: implements `serde::Serialize` and `serde::Deserialize` for `DateTime`, `NaiveDateTime`, `NaiveDate`, and `NaiveTime`. Disable with `default-features = false` for a zero-dependency build.

## Documentation

API documentation is hosted on the [Fero Registry](https://fero-lang.github.io/registry/crates/chrono.html).

## License

MIT
