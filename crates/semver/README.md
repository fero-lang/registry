# semver

Semantic Versioning 2.0 parsing, comparison, and version requirement matching.

Part of the official [fero-crates](https://github.com/fero-crates) ecosystem for the [Fero](https://github.com/fero-lang/fero) programming language.

## Usage

Add `semver` to your `fero.toml`:

```toml
[dependencies]
semver = "0.1.4"
```

```fero
use semver::{Version, VersionReq};

let v = Version::parse("1.2.3-alpha.1+build.42").unwrap();
let req = VersionReq::parse("^1.2, <2.0").unwrap();
assert!(!req.matches(&v)); // prerelease excluded unless opted in
assert!(req.matches(&Version::parse("1.5.0").unwrap()));
```

## Features

- `serde`: enables `Serialize` and `Deserialize` for `Version`, `Comparator`, and `VersionReq`.

## Documentation

API documentation is hosted on the [Fero Registry](https://fero-lang.github.io/registry/crates/semver.html).

## License

MIT
