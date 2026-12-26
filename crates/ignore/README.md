# ignore

Fast, `.gitignore`-aware single-threaded and parallel directory walker for Fero.

Designed for file pickers, project-wide code search, linters, and build tools.

## Features

- **Standards-compliant `.gitignore` rule engine (`ignore::gitignore`)**:
  - Backed by `glob::Glob` and `glob::GlobSet` fast-path matching.
  - Supports `#` comments, `\#` / `\!` escaping, trailing space trimming (respecting `\ `), `!` negation (whitelist) rules, directory-only trailing `/`, leading and internal `/` anchoring, and `**` recursive matching.
  - Enforces the `gitignore(5)` parent-exclusion rule (`matched_path_or_any_parents` never re-includes a file whose parent directory was excluded).
- **Full ignore hierarchy**:
  1. High-precedence include/exclude `Override` globs (`OverrideBuilder`).
  2. Hidden files and directories (skipped by default via `hidden(true)`).
  3. Custom ignore files (`add_custom_ignore_filename`).
  4. `.ignore` files (override `.gitignore` in the same directory).
  5. Nested and ancestor `.gitignore` files up to the enclosing git repository root.
  6. `.git/info/exclude` (including git worktree/submodule `gitdir:` pointer files).
  7. Global gitignore (`~/.config/git/ignore` via `dirs::config_dir()` or `$HOME/.gitignore_global`).
- **Single-threaded & Parallel walkers**:
  - Lazy depth-first `Walk` (`Iterator<Item = Result<DirEntry, Error>>`).
  - Multi-threaded `WalkParallel` with shared-queue work distribution, per-worker local continuation, `Arc`-shared parent matcher chains, and clean `WalkState::Skip` / `WalkState::Quit` support.
- **Symlink loop protection**: Optional `follow_links(true)` tracks canonical ancestor directories and reports cycles as `Error::Loop`.

## Usage

Add `ignore` to your `fero.toml`:

```toml
[dependencies]
ignore = "0.2"
```

### Walking a directory tree

```fero
use std::path::Path;

use ignore::{WalkBuilder, WalkState};

fn main() {
    // Single-threaded walk
    for result in WalkBuilder::new(Path::new(".")).build() {
        if let Ok(entry) = result {
            if entry.file_type().map_or(false, |ft| ft.is_file()) {
                println!("{}", entry.path().display());
            }
        }
    }

    // Multi-threaded parallel walk
    let paths = WalkBuilder::new(Path::new("."))
        .threads(4)
        .build_parallel()
        .collect_paths();
    println!("visited {} entries", paths.len());

    // Early termination / subtree skipping with `visit`
    WalkBuilder::new(Path::new("."))
        .build_parallel()
        .visit(|res| {
            if let Ok(entry) = res {
                if entry.file_name() == "vendor" {
                    return WalkState::Skip;
                }
            }
            WalkState::Continue
        });
}
```

### Matching paths directly with `Gitignore`

```fero
use std::path::Path;

use ignore::gitignore::GitignoreBuilder;

fn main() {
    let mut builder = GitignoreBuilder::new(Path::new("/repo"));
    builder.add_line(None, "*.log").unwrap();
    builder.add_line(None, "!important.log").unwrap();
    builder.add_line(None, "target/").unwrap();
    let gi = builder.build().unwrap();

    assert!(gi.matched(Path::new("/repo/debug.log"), false).is_ignore());
    assert!(gi.matched(Path::new("/repo/sub/important.log"), false).is_whitelist());
    assert!(gi.matched(Path::new("/repo/target"), true).is_ignore());
    assert!(gi.matched(Path::new("/repo/target"), false).is_none());
}
```

## Documentation

API documentation is hosted on the [Fero Registry](https://fero-lang.github.io/registry/crates/ignore.html).

## License

MIT
