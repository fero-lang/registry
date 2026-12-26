# lru

Fast, zero-dependency, safe O(1) LRU and weight-bounded LRU caches for Fero.

## Features

- **100% Safe Pure Fero (`0` `unsafe`)**: Backed by an index-based doubly-linked list arena with free-list slot reuse + `HashMap<K, usize>`.
- **`LruCache<K, V>`**: O(1) `get`, `get_mut`, `peek`, `peek_mut`, `peek_mru`, `peek_lru`, `put`, `push`, `get_or_insert`, `get_or_try_insert`, `pop`, `pop_lru`, `promote`, `demote`, `resize`, `clear`, and MRU → LRU `iter()`.
- **`WeightedLruCache<K, V>`**: O(1) amortized weight/byte/pixel-budget LRU cache (`get`, `get_mut`, `peek`, `peek_mut`, `peek_mru`, `peek_lru`, `push`, `pop`, `pop_lru`, `promote`, `demote`, `set_max_weight`, `clear`, `iter`) that automatically evicts least recently used entries to stay within `max_weight` (ideal for GPU texture atlases, image caches, and HTTP response caches).

## Quick Start

```fero
use lru::{LruCache, WeightedLruCache};

let mut cache = LruCache::new(2);
cache.put("a", 1);
cache.put("b", 2);
let _ = cache.get(&"a"); // promotes "a"
assert_eq!(cache.push("c", 3), Some(("b", 2)));

let mut bytes_cache = WeightedLruCache::new(1024);
bytes_cache.push("icon.png", vec![0u8; 512], 512);
```

## License

MIT
