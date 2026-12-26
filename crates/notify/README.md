# notify

Zero-dependency, cross-platform filesystem change watcher with a built-in event debouncer for Fero.

## Features

- **Zero dependencies**: talks directly to native OS APIs on every platform.
  - **Windows**: `ReadDirectoryChangesW` with `OVERLAPPED` I/O and `WaitForMultipleObjects` wake signaling.
  - **Linux**: `inotify` (`inotify_init1`) with `poll` and a self-pipe wake mechanism.
  - **macOS**: `kqueue` (`EVFILT_VNODE`) with `EVFILT_READ` self-pipe wake signaling and recursive directory tracking.
  - **Other targets** (BSD, WASI, JS/Wasm): clean stub returning `ErrorKind::Unsupported`.
- **Recursive and single-file watching**: watch entire directory trees (`RecursiveMode::Recursive`), a single directory (`RecursiveMode::NonRecursive`), or an individual file.
- **Built-in `Debouncer` & `Debouncer::coalesce_events`**: collapses rapid bursts of saves/edits into clean deduplicated batches (`Create` + `Modify` -> `Create`, `Create` + `Remove` -> dropped, repeated `Modify` -> single `Modify`).
- **RAII cleanup**: dropping a `Watcher` or `Debouncer` immediately wakes and joins its background thread with zero handle or descriptor leaks.

## Usage

Add `notify` to your `fero.toml`:

```toml
[dependencies]
notify = "0.2.0"
```

### Raw event channel

```fero
use std::path::Path;
use std::sync::mpsc;
use notify::{RecursiveMode, Watcher};

fn main() {
    let (tx, rx) = mpsc::channel();
    let mut watcher = Watcher::new(tx).expect("failed to create watcher");
    watcher
        .watch(Path::new("."), RecursiveMode::Recursive)
        .expect("failed to watch directory");

    while let Ok(event) = rx.recv() {
        println!("{:?}: {:?}", event.kind, event.paths);
    }
}
```

### Debounced event batches

```fero
use std::path::Path;
use std::sync::mpsc;
use std::time::Duration;
use notify::{Debouncer, RecursiveMode};

fn main() {
    let (tx, rx) = mpsc::channel();
    let mut debouncer =
        Debouncer::new(Duration::from_millis(100), tx).expect("failed to create debouncer");
    debouncer
        .watch(Path::new("."), RecursiveMode::Recursive)
        .expect("failed to watch directory");

    while let Ok(batch) = rx.recv() {
        for event in batch {
            println!("{:?}: {:?}", event.kind, event.paths);
        }
    }
}
```

## Documentation

API documentation is hosted on the [Fero Registry](https://fero-lang.github.io/registry/crates/notify.html).

## License

MIT
