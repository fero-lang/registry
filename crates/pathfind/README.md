# pathfind

Grid navigation for games: A\*, jump point search and weighted flow fields with incremental updates.

Part of the official [fero-crates](https://github.com/fero-crates) ecosystem for the [Fero](https://github.com/fero-lang/fero) programming language.

- `PathFinder::find`: A\* for a single unit, with your own rules for steps and goals.
- `PathFinder::find_open`: jump point search, for maps on which every open tile costs the same.
- `FlowField`: one map which leads any number of units to the closest target. Walls can be blocked or merely expensive, targets can be more or less attractive, and after a change only the affected part of the map is computed again.

## Usage

Add `pathfind` to your `fero.toml`:

```toml
[dependencies]
math = "0.2.1"
pathfind = "0.1"
```

```fero
use math::IVec2;
use pathfind::{FlowField, Grid, PathFinder};

let grid = Grid::new(16, 16);
let gate = grid.index(IVec2::new(8, 8));

// Hundreds of units share a field. Walls can be torn down, which takes as long as 20 steps.
let mut field = FlowField::new(grid);
field.set_target(gate, 0, 1);
for y in 0..16 {
    field.set_weight(grid.index(IVec2::new(5, y)), 20);
}
field.refresh();
let unit = grid.index(IVec2::new(2, 8));
assert_eq!(field.next(unit), Some(unit + 1));

// A single unit looks for its own way around a wall.
let open = |tile: usize| grid.pos(tile).x != 5 || grid.pos(tile).y == 0;
let path = PathFinder::new(grid).find_open(unit, gate, open).unwrap();
assert_eq!(path.last(), Some(&gate));
```

`fero run --example siege` prints how a horde walks around or through a wall.

## Documentation

API documentation is hosted on the [Fero Registry](https://fero-lang.github.io/registry/crates/pathfind.html).

## License

MIT
