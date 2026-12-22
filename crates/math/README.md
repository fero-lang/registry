# math

Fast, zero-dependency 2D/3D linear algebra and geometry math library for Fero, designed for GPU rendering, simulation, and games.

## Highlights

- **Vectors**: `Vec2`, `Vec3`, `Vec4` (`f32`), `DVec2`, `DVec3`, `DVec4` (`f64`), `IVec2`, `IVec3`, `IVec4` (`i32`), `UVec2`, `UVec3`, `UVec4` (`u32`).
- **Matrices** (column-major, `#[repr(C)]`, matching WGSL/Metal/Vulkan/HLSL): `Mat2`, `Mat3`, `Mat4` with perspective/orthographic projections (`0..1` and `-1..1` depth ranges), `look_at`, TRS composition/decomposition, inverse, transpose.
- **Rotations & Transforms**: `Quat` (axis-angle, Euler, slerp/nlerp, matrix conversion), `Affine2`, and `Affine3`.
- **Geometry**: `Rect`, `IRect`, `Aabb`, `Sphere`, `Ray`, `Plane`, and `Frustum` culling.
- **GPU-ready memory layout**: All core types are `#[repr(C)]` with `as_bytes()` and `to_cols_array()` helpers for direct buffer uploads.

## Quick Example

```fero
use math::{Mat4, Quat, Vec3, vec3};

let eye = vec3(0.0, 2.0, 5.0);
let view = Mat4::look_at_rh(eye, Vec3::ZERO, Vec3::Y);
let proj = Mat4::perspective_rh(60.0f32.to_radians(), 16.0 / 9.0, 0.1, 100.0);
let model = Mat4::from_rotation_translation(
    Quat::from_rotation_y(45.0f32.to_radians()),
    vec3(1.0, 0.0, 0.0),
);
let mvp = proj * view * model;
let bytes: &[u8] = mvp.as_bytes();
assert_eq!(bytes.len(), 64);
```

## License

MIT

## Feature Flags

- `serde` *(off by default)*: Enables `serde::Serialize` and `serde::Deserialize` for all vector, matrix, quaternion, affine, and geometry types.
