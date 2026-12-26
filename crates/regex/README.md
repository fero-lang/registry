# regex

Regular expression engine with capture groups, replacement, and multi-pattern sets.

Part of the official [fero-crates](https://github.com/fero-crates) ecosystem for the [Fero](https://github.com/fero-lang/fero) programming language.

## Usage

Add `regex` to your `fero.toml`:

```toml
[dependencies]
regex = "0.2.0"
```

```fero
use regex::{Regex, RegexSet};

let re = Regex::new(r"(?P<y>\d{4})-(?P<m>\d{2})").unwrap();
assert!(re.is_match("released on 2024-05"));

let caps = re.captures("released on 2024-05").unwrap();
assert_eq!(caps.name("y").unwrap().as_str(), "2024");
assert_eq!(caps.at(2), "05");

assert_eq!(
    re.replace_all("2024-05 and 2025-01", "$m/$y"),
    "05/2024 and 01/2025"
);

let set = RegexSet::new([r"ERROR", r"WARN", r"req=\d+"]).unwrap();
assert!(set.matches("ERROR req=42").matched(0));
```

## Documentation

API documentation is hosted on the [Fero Registry](https://fero-lang.github.io/registry/crates/regex.html).

## License

MIT
