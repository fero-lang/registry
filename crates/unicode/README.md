# unicode

Zero-dependency, table-driven Unicode text utilities for Fero editors, TUI cell grids, and terminal emulators.

## Modules

- **`unicode::width`** — Monospace display column width (`char_width`, `char_width_cjk`, `str_width`, `str_width_cjk`) with an ASCII fast path and full grapheme-cluster awareness (combining marks, East Asian Wide/Fullwidth/Ambiguous, ZWJ emoji sequences, regional-indicator flags, variation selectors `U+FE0F`/`U+FE0E`, keycaps, and skin-tone modifiers).
- **`unicode::grapheme`** — UAX #29 Extended Grapheme Cluster segmentation (`graphemes`, `grapheme_indices`, `next_grapheme_boundary`, `prev_grapheme_boundary`, `is_grapheme_boundary`) with forward and reverse (`DoubleEndedIterator`) iteration.
- **`unicode::linebreak`** — UAX #14 line breaking of Unicode 17 (`linebreaks`, `LineBreaks`, `BreakKind`) for soft-wrapping across English, CJK, Kana, punctuation, numbers, identifiers, URLs, and emoji clusters.

## Usage

Add `unicode` to your `fero.toml`:

```toml
[dependencies]
unicode = "0.1"
```

```fero
use unicode::{
    grapheme::graphemes,
    linebreak::{BreakKind, linebreaks},
    width::{char_width, str_width},
};

fn main() {
    assert_eq!(char_width('中'), Some(2));
    assert_eq!(str_width("Hello, 世界! 👨‍👩‍👧‍👦"), 15);

    let clusters: Vec<&str> = graphemes("e\u{0301}🇨🇳").collect();
    assert_eq!(clusters, vec!["e\u{0301}", "🇨🇳"]);

    for (offset, kind) in linebreaks("你好，world!") {
        println!("{} {:?}", offset, kind);
    }
}
```

## License

MIT — see [LICENSE](LICENSE).
