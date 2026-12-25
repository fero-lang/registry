# anim3d

Pure-Fero 3D procedural hard-surface meshes, bounding volumes, frustum culling, tactical cameras, skeletal animation, and Vertex Animation Texture (VAT) baking.

All camera projections and frustum extractors use right-handed coordinates with `[0, 1]` clip-space depth (WebGPU / Direct3D 12 / Metal / Vulkan).

## Features

- **Bounds & Culling**: `Aabb`, `BoundingSphere`, and 6-plane `Frustum` visibility culling with Arvo affine AABB transforms.
- **Tactical Cameras**: `Camera3d` and `CameraMode` with 3/4 perspective and orthographic presets, `world_to_screen`, `screen_to_ray`, and `pick_ground_plane`.
- **Procedural Meshes**: `Vertex3d` (64 B), `SkinnedVertex3d` (88 B), `MeshData`, and `SkinnedMeshData` with flat/smooth normals, Gram-Schmidt tangents, and constructors (`MeshData::box_mesh`, `MeshData::bevel_box`, `MeshData::cylinder`, `MeshData::capsule`, `MeshData::uv_sphere`, `MeshData::plane_grid`, `MeshData::octagonal_turret_base`).
- **Skeletal Animation**: `Skeleton`, `Joint`, `Pose` blending, `AnimClip3d` keyframe sampling (`Step` / `Linear`), skinning matrix palettes, and weapon/tool `socket_matrix` evaluation.
- **VAT Baking**: `VatBake` CPU-skinned `RGBA32F` position/normal texture baker for single-draw-call GPU instanced crowds, plus `skin_vertex` and `skin_mesh_cpu`.

## Quick Start

```fero
use anim3d::{Camera3d, MeshData};
use math::Vec3;

let mut mesh = MeshData::box_mesh(2.0, 2.0, 2.0);
mesh.compute_tangents();
let bounds = mesh.aabb();

let cam = Camera3d::tactical_perspective(Vec3::ZERO, 20.0);
let frustum = cam.frustum(16.0 / 9.0);
assert!(frustum.intersects_aabb(bounds));
```

## Example & Benchmarks

```sh
fero run --example tactical_rig
fero bench
```

## License

MIT
