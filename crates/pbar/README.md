# pbar

Cross-platform terminal progress bars and spinners with above-bar logging for Fero.

## Features

- **Leading spinner animation** (`⠋ ⠙ ⠹ ⠸ ⠼ ⠴ ⠦ ⠧ ⠇ ⠏` or ASCII `|/-\`) with optional background steady-tick thread.
- **Bottom-pinned bar + above-bar logging**: `ProgressBar::println` and `ProgressBar::suspend` atomically clear the bar, print permanent output above it, and redraw the bar underneath.
- **TTY-aware**: inline ANSI updates only render on interactive terminals; redirected pipes and CI logs stay clean while permanent log lines still print.
- **Width-aware truncation**: adapts bar width and truncates trailing status messages cleanly to fit the terminal columns without line wrapping.
- **Thread-safe**: `ProgressBar` is a `Clone` handle safe to share across worker threads.

## Usage

```fero
use std::time::Duration;
use pbar::{ProgressBar, ProgressStyle};

fn main() {
    let pb = ProgressBar::new(20)
        .with_style(ProgressStyle::default_bar())
        .with_prefix("Building")
        .with_message("core, net");
    pb.enable_steady_tick(Duration::from_millis(80));

    for i in 0..20 {
        pb.println(format!("   Compiling crate-{}", i).as_str());
        pb.inc(1);
    }
    pb.finish_and_clear();
}
```
