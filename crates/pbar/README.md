# pbar

Cross-platform terminal progress bars and spinners with above-bar logging for Fero.

Part of the official [fero-crates](https://github.com/fero-crates) ecosystem for the [Fero](https://github.com/fero-lang/fero) programming language.

## Features

- **Leading spinner animation** (`⠋ ⠙ ⠹ ⠸ ⠼ ⠴ ⠦ ⠧ ⠇ ⠏` or ASCII `|/-\`) with optional background steady-tick thread that cleans up automatically on drop.
- **Bottom-pinned bar + above-bar logging**: `ProgressBar::println` and `ProgressBar::suspend` atomically clear the bar, print permanent output above it, and redraw the bar underneath.
- **TTY-aware**: inline ANSI updates only render on interactive terminals; redirected pipes and CI logs stay clean while permanent log lines still print.
- **Width-aware & ANSI-safe truncation**: adapts bar width and truncates trailing status messages cleanly to fit terminal columns without breaking ANSI escape codes or wrapping lines.
- **Thread-safe**: `ProgressBar` is a `Clone` handle safe to share across worker threads.

## Usage

Add `pbar` to your `fero.toml`:

```toml
[dependencies]
pbar = "0.4.0"
```

```fero
use std::time::Duration;

use pbar::{ProgressBar, ProgressStyle};

fn main() {
    let pb = ProgressBar::new(10)
        .with_style(ProgressStyle::default_bar())
        .with_prefix("Building")
        .with_message("core");
    pb.enable_steady_tick(Duration::from_millis(80));

    for i in 0..10 {
        pb.println(format!("   Compiling crate-{}", i).as_str());
        pb.inc(1);
    }
    pb.finish_and_clear();
}
```

## Documentation

API documentation is hosted on the [Fero Registry](https://fero-lang.github.io/registry/crates/pbar.html).

## License

MIT
