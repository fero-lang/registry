# fuzzy

High-performance, zero-dependency, multi-threaded fuzzy matcher and scorer for file pickers, command palettes, and symbol search in Fero.

## Features

- **Zero-allocation steady-state `Matcher`**: reuses internal Smith-Waterman DP and traceback scratch buffers across candidates.
- **Fast ASCII path + full Unicode fallback**: byte-level subsequence prefilter rejects non-matches in nanoseconds, with full Unicode character classification and case folding when non-ASCII text is present.
- **Rich scoring model**: affine-gap Smith-Waterman alignment rewarding consecutive runs, word/delimiter boundaries (`/` `\` `_` `-` `.` whitespace), `camelCase` transitions, prefix matches, and filename matches in `Config::path()` mode.
- **Extended multi-atom `Pattern` queries**: space-separated AND atoms with `!negation`, `^prefix`, `suffix$`, `'substring`, and `^exact$` modifiers plus backslash escapes.
- **Built-in multi-threaded parallel search with cancellation**: `Matcher::match_list`, `Matcher::match_strings`, `Pattern::match_list`, `Pattern::match_strings`, and `ParallelMatcher` automatically parallelize across CPU cores above `PARALLEL_THRESHOLD` (4,096 items) with lock-free per-worker scratch buffers, exact Top-K pruning, and cooperative `AtomicBool` cancellation.

## Installation

Add `fuzzy` to your `fero.toml`:

```toml
[dependencies]
fuzzy = "0.2.0"
```

## Usage

```fero
use std::sync::atomic::AtomicBool;
use fuzzy::{Config, Matcher, ParallelMatcher, Pattern};

fn main() {
    // Single-threaded zero-allocation matcher with character indices.
    let mut matcher = Matcher::new(Config::path());
    let mut indices = Vec::new();
    if let Some(score) = matcher.fuzzy_indices("src/utils/main.fr", "main", &mut indices) {
        println!("score={} indices={:?}", score, indices);
    }

    // Multi-atom extended pattern matching.
    let pattern = Pattern::parse("src main !test .fr$", Config::path().case_matching);
    assert!(matcher.match_pattern("src/utils/main.fr", &pattern).is_some());
    assert!(matcher.match_pattern("src/tests/main_test.fr", &pattern).is_none());

    // Parallel search over a list of paths (auto-parallelized for 4096+ items).
    let items = ["src/main.fr", "src/lib.fr", "tests/main_test.fr"];
    let hits = Matcher::match_list(&items, "main !test", Config::path(), 20);
    println!("top hit: {}", items[hits[0].index]);

    // Reusable Arc-backed snapshot with cooperative cancellation.
    let pm = ParallelMatcher::new(
        vec![String::from("src/main.fr"), String::from("src/score.fr")],
        Config::path(),
    );
    let cancel = AtomicBool::new(false);
    let top = pm.search_cancel("score", 10, &cancel);
    println!("best: {:?}", pm.get(top[0].index));
}
```

## License

MIT
