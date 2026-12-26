# glob

Fast, zero-dependency glob pattern compiler and multi-pattern `GlobSet` matcher for Fero.

Designed for `.gitignore` rules, LSP file-watch globs, build tools, and general cross-platform path matching.

## Features

- **Full glob syntax**:
  - `?` matches any single character (excluding `/` when `literal_separator` is enabled, the default).
  - `*` matches zero or more characters (not crossing `/` when `literal_separator` is enabled).
  - `**` matches zero or more path segments (`**/foo`, `foo/**`, `a/**/b`).
  - `[abc]`, `[a-z]`, `[!a-z]` / `[^a-z]` character classes (with escaped `\]`, `\-`).
  - `{a,b,c}` alternation braces, including arbitrarily nested braces (`{src,lib}/**/*.{fr,rs}`).
  - Configurable `\` escaping (`backslash_escape`), case-insensitivity (`case_insensitive`), and path-separator handling (`literal_separator`).
- **Seamless cross-platform path matching**: Windows `\` separators in candidate paths are normalized to `/` automatically, so `src\main.fr` matches `src/*.fr`.
- **Fast-path dispatch**: Common patterns (`*.rs`, `**/*.tmp`, `target`, `**/node_modules/**`, `src/*`, `src/**/*.fr`, `*.{fr,rs}`) hit O(1) hash maps or direct prefix/suffix checks without invoking the general engine.
- **Linear-time, ReDoS-proof fallback**: General patterns compile to a bitset-accelerated Thompson NFA with zero catastrophic backtracking (`*a*a*a*a*a*a*b` runs in linear time).
- **Ordered multi-pattern matching**: `GlobSet::matches` / `GlobSet::matches_into` return all matching pattern indices in ascending insertion order, ideal for `.gitignore` last-match-wins negation rules.

## Installation

Add `glob` to your `fero.toml`:

```toml
[dependencies]
glob = "0.1.1"
```

## Usage

```fero
use glob::{Glob, GlobOptions, GlobSetBuilder};

fn main() {
    let g = Glob::new("{src,lib}/**/*.{fr,rs}").unwrap();
    assert!(g.is_match("src/main.fr"));
    assert!(g.is_match("lib\\sub\\mod.rs"));

    let mut builder = GlobSetBuilder::new();
    builder.add(Glob::new("*.tmp").unwrap());
    builder.add(Glob::new("target/**").unwrap());
    builder.add(Glob::new("src/**/*.fr").unwrap());
    let set = builder.build().unwrap();

    assert!(set.is_match("target/debug/app"));
    assert_eq!(set.matches("src/parser/ast.fr"), vec![2]);

    let ci = Glob::with_options(
        "*.MD",
        GlobOptions {
            case_insensitive: true,
            ..GlobOptions::default()
        },
    )
    .unwrap();
    assert!(ci.is_match("readme.md"));
}
```

## License

MIT
