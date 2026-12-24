# jobserver

GNU Make and Cargo compatible cross-process jobserver client and server.

Part of the official [fero-crates](https://github.com/fero-crates) ecosystem for the [Fero](https://github.com/fero-lang/fero) programming language.

## Usage

Add `jobserver` to your `fero.toml`:

```toml
[dependencies]
jobserver = "0.2.0"
```

```fero
use jobserver::Jobserver;

Jobserver::init(Some(4));
let tokens = Jobserver::acquire_up_to(2);
assert_eq!(tokens.count(), 2);

let mut cmd = std::process::Command::new("make");
Jobserver::configure_command(&mut cmd);
```

## Documentation

API documentation is hosted on the [Fero Registry](https://fero-lang.github.io/registry/crates/jobserver.html).

## License

MIT
