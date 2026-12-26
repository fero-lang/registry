# indexmap

A hash table with consistent order and fast iteration for Fero, modeled after Rust's `indexmap`.

## Highlights

- **Deterministic insertion order**: Iteration order is independent of key hash values and preserved across lookups, updates, and resizing.
- **Fast O(1) operations**: Expected O(1) lookup, insertion, `swap_remove`, and positional indexing (`get_index`, `map[i]`, `first`, `last`), plus order-preserving `shift_remove`.
- **Contiguous storage**: Entries live in a dense `Vec`, making `iter()`, `keys()`, `values()`, sorting, and binary search cache-friendly.
- **Full `IndexSet`**: Ordered set with lazy double-ended `union`, `intersection`, `difference`, and `symmetric_difference` iterators.
- **Flexible lookups**: Supports `Equivalent<K>` (automatically implemented for `K: Borrow<Q>`) so borrowed keys and composite keys can look up owned entries without allocating.
- **Zero default dependencies & 100% safe Fero**: Works on Linux, macOS, Windows, and `js-wasm32`.
- **Optional `serde` feature**: Serializes and deserializes `IndexMap` as an ordered map and `IndexSet` as an ordered sequence.

## Quick Start

Add `indexmap` to `fero.toml`:

```toml
[dependencies]
indexmap = "0.1"
```

Use `IndexMap`, `IndexSet`, and the `indexmap!` / `indexset!` macros:

```fero
use indexmap::{IndexMap, indexmap, indexset};

fn main() {
    let mut scores: IndexMap<&str, i32> = indexmap! {
        "alice" => 10,
        "bob" => 20,
        "carol" => 15,
    };

    // Updating keeps the key's original position.
    scores.insert("bob", 25);

    // Access by key or by positional index.
    assert_eq!(scores["bob"], 25);
    assert_eq!(scores.get_index(1), Some((&"bob", &25)));

    // Set operations preserve insertion order.
    let a = indexset! { "a", "b", "c" };
    let b = indexset! { "b", "d" };
    let diff: Vec<&str> = a.difference(&b).copied().collect();
    assert_eq!(diff, vec!["a", "c"]);
}
```

## Features

| Feature | Default | Description |
| :--- | :---: | :--- |
| `serde` | No | Implements `serde::Serialize` and `serde::Deserialize` for `IndexMap` and `IndexSet` |

## License

MIT
