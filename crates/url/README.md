# url

WHATWG URL parser, percent-encoding, and query serializer.

Part of the official [fero-crates](https://github.com/fero-crates) ecosystem for the [Fero](https://github.com/fero-lang/fero) programming language.

## Usage

Add `url` to your `fero.toml`:

```toml
[dependencies]
url = "0.2"
```

Parse, resolve, and manipulate URLs:

```fero
use url::{Host, Url, percent_encoding::{NON_ALPHANUMERIC, utf8_percent_encode}};

fn main() {
    let base = Url::parse("https://example.com:8443/api/v1/users?role=admin#top").unwrap();
    assert_eq!(base.scheme(), "https");
    assert_eq!(base.host(), Some(Host::Domain("example.com")));
    assert_eq!(base.port(), Some(8443));
    assert_eq!(base.path(), "/api/v1/users");

    let mut next = base.join("../search").unwrap();
    next.query_pairs_mut()
        .append_pair("q", "fero lang")
        .append_pair("page", "2");
    assert_eq!(next.as_str(), "https://example.com:8443/api/search?q=fero+lang&page=2");

    let encoded = utf8_percent_encode("hello world!", NON_ALPHANUMERIC).to_string();
    assert_eq!(encoded, "hello%20world%21");
}
```

## Features

- `serde` *(enabled by default)*: implements `serde::Serialize` and `serde::Deserialize` for `Url`. Disable default features for a zero-dependency build:

```toml
[dependencies]
url = { version = "0.2", default-features = false }
```

## Documentation

API documentation is hosted on the [Fero Registry](https://fero-lang.github.io/registry/crates/url.html).

## License

MIT
