# log

Lightweight logging facade and configurable env logger.

Part of the official [fero-crates](https://github.com/fero-crates) ecosystem for the [Fero](https://github.com/fero-lang/fero) programming language.

## Usage

Add `log` to your `fero.toml`:

```toml
[dependencies]
log = "0.2"
```

Initialize the built-in `FERO_LOG` logger early in `main` and log with the lazy macros:

```fero
fn main() {
    log::init(); // FERO_LOG=info, FERO_LOG=net=debug,warn, ...

    let workers = 4;
    log::info!("starting with {} workers", workers);
    log::warn!("low disk space");
    log::error!(target: "net", "connection reset");
}
```

Or configure filters and formatting in code with `Builder`:

```fero
use log::{Builder, LevelFilter, Target};

fn main() {
    Builder::new()
        .filter_level(LevelFilter::Info)
        .filter_module("myapp::net", LevelFilter::Debug)
        .format_timestamp_millis()
        .target(Target::Stderr)
        .init();

    log::info!("ready");
}
```

## Documentation

API documentation is hosted on the [Fero Registry](https://fero-lang.github.io/registry/crates/log.html).

## License

MIT
