# spatial

2D spatial indexing and lightweight collision helpers for Fero games:
- `SpatialHash`: zero-allocation-per-tick uniform grid for O(1) circle, cone, and cell queries.
- `QuadTree`: static bounding-box broadphase tree.
- `Aabb`, `ray_circle`, `segment_circle`, and `angle_diff`.
