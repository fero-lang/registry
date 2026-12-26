# rope

A zero-dependency, copy-on-write B-tree rope text buffer for Fero.

## Features

- **Balanced B-tree with UTF-8 leaf chunks** (500–1024 bytes per leaf, branching factor 4–8), never splitting UTF-8 characters or `\r\n` line breaks across chunk boundaries.
- **`O(1)` copy-on-write cloning**: backed by `std::sync::Arc` structural sharing so undo/redo snapshots and background threads clone the entire buffer in constant time and copy only the `O(log n)` edited path on mutation.
- **`O(log n)` editing**: `insert`, `insert_char`, `remove`, `append`, and `split_off`.
- **`O(log n)` index conversions**: `byte_to_char`, `char_to_byte`, `byte_to_line`, `line_to_byte`, `char_to_line`, and `line_to_char` (plus fallible `try_*` variants), recognizing `\n`, `\r\n` (as 1 break), and standalone `\r` (as 1 break).
- **`O(n)` bottom-up bulk construction** via `Rope::from_str`.
- **Zero-copy slicing and iteration**: `RopeSlice` (with `O(1)` `as_str()` fast path for single-chunk slices), `Chunks`, `Lines`, `Chars`, `Bytes`, and streaming `write_to`.

## Installation

Add `rope` to your `fero.toml`:

```toml
[dependencies]
rope = "0.2"
```

## Usage

```fero
use rope::Rope;

fn main() {
    let mut text = Rope::from_str("Hello, world!\nSecond line.\r\nThird line.");
    assert_eq!(text.len_lines(), 3);
    assert_eq!(text.line(0), "Hello, world!\n");
    assert_eq!(text.line(1), "Second line.\r\n");

    // O(1) snapshot via structural sharing
    let snapshot = text.clone();
    text.insert(7, "Fero ");
    assert_eq!(text.line(0), "Hello, Fero world!\n");
    assert_eq!(snapshot.line(0), "Hello, world!\n");

    // O(log n) index conversions
    let line_start = text.line_to_char(1);
    assert_eq!(text.char_to_line(line_start), 1);
}
```

## License

MIT
