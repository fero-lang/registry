# errors

Ergonomic, zero-dependency error handling for Fero — combining library-level `#[derive(Error)]` (modeled after Rust's `thiserror`) and application-level `Report` / `Context` chains (modeled after `anyhow`) in one official crate.

## Installation

Add `errors` to your `fero.toml`:

```toml
[dependencies]
errors = "0.1"
```

## Library Errors: `#[derive(Error)]`

```fero
use errors::Error;

#[derive(Debug, Error)]
pub enum ConfigError {
    #[error("failed to read config: {0}")]
    Io(#[from] std::io::Error),

    #[error("invalid port `{port}` (expected 1..=65535)")]
    InvalidPort { port: i32 },

    #[error(transparent)]
    Other(#[from] errors::Report),
}
```

Supported attributes:
- `#[error("message {0} {field:?}")]` — generates `Display` with positional, named, and formatting specifiers (`{:?}`, `{:#?}`, `{:x}`, `{{`, `}}`) plus optional extra arguments (`#[error("len {}", .0.len())]`).
- `#[error(transparent)]` — delegates both `Display` and `std::error::Error::source()` to a single inner error field.
- `#[from]` — implies `#[source]` and generates `impl From<Field> for ErrorType`.
- `#[source]` (or a field named `source`) — wires `std::error::Error::source()`.

## Application Errors: `Report`, `Context`, `bail!`, `ensure!`

```fero
use errors::{Context, Result, bail, ensure};

fn load_port(raw: Option<&str>) -> Result<u16> {
    let s = raw.context("PORT is not configured")?;
    let port: u16 = s
        .parse()
        .with_context(|| format!("invalid PORT `{}`", s))?;
    ensure!(port >= 1024, "port {} requires elevated privileges", port);
    if port == 65535 {
        bail!("port 65535 is reserved");
    }
    Ok(port)
}
```

Formatting a `Report`:
- `{}` — outermost message only
- `{:#}` — compact single-line chain (`outer: middle: root`)
- `{:?}` — multi-line report with numbered `Caused by:` section
- `{:#?}` — debug representation of the underlying error

## License

MIT
