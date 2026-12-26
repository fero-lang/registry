# spatial

2D spatial indexing and lightweight collision queries for Fero games.

Part of the official [fero-crates](https://github.com/fero-crates) ecosystem for the [Fero](https://github.com/fero-lang/fero) programming language.

- `SpatialHash`: zero-allocation-per-tick uniform grid for O(1) circle, cone, and cell queries.
- `QuadTree`: hierarchical bounding-box broadphase tree without straddling-item duplication.
- `Aabb`: normalized 2D axis-aligned bounding box.
- `geom`: `Circle`, `ray_circle`, `segment_circle`, and `angle_diff`.

## Usage

Add `spatial` to your `fero.toml`:

```toml
[dependencies]
spatial = "0.2"
```

```fero
use spatial::{Aabb, QuadTree, SpatialHash};

let mut grid = SpatialHash::new(256, 256, 4);
grid.insert(0, 10.0, 10.0);
grid.insert(1, 11.5, 10.2);
grid.insert(2, 80.0, 80.0);

let mut found = Vec::new();
grid.query_circle(10.0, 10.0, 3.0, |id, _dist| found.push(id));
assert_eq!(found.len(), 2);

let mut qt = QuadTree::new(Aabb::new(0.0, 0.0, 256.0, 256.0));
qt.insert(42, Aabb::from_center(32.0, 32.0, 4.0, 4.0));
let mut hits = Vec::new();
qt.query(&Aabb::new(20.0, 20.0, 40.0, 40.0), &mut hits);
assert_eq!(hits, vec![42]);
```

Run the example:

```sh
fero run --example boids_broadphase
```

## Documentation

API documentation is hosted on the [Fero Registry](https://fero-lang.github.io/registry/crates/spatial.html).

## License

MIT
