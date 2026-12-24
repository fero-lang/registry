# slotmap

Containers with stable generational keys that never point at the wrong value.

Part of the official [fero-crates](https://github.com/fero-crates) ecosystem for the [Fero](https://github.com/fero-lang/fero) programming language.

- `SlotMap`: insert, remove and lookup in constant time. The default choice.
- `DenseSlotMap`: the same with all values next to each other, for the fastest iteration.
- `SecondaryMap`: attaches more data to the keys of another map.

A key stays valid until its value is removed. After that it finds nothing, even when the same place in memory is used again.

## Usage

Add `slotmap` to your `fero.toml`:

```toml
[dependencies]
slotmap = "0.1"
```

```fero
use slotmap::{SecondaryMap, SlotMap};

let mut units = SlotMap::new();
let scout = units.insert("scout");
let tank = units.insert("tank");

let mut health = SecondaryMap::new();
health.insert(tank, 100);

units.remove(scout);
let medic = units.insert("medic"); // uses the place of the scout again
assert_eq!(units.get(scout), None);
assert_eq!(units[medic], "medic");
assert_eq!(health.get(tank), Some(&100));
```

## Features

- `serde`: saves and loads keys and all three maps. Keys stay valid across a save.

## Documentation

API documentation is hosted on the [Fero Registry](https://fero-lang.github.io/registry/crates/slotmap.html).

## License

MIT
