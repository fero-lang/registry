# math

Fast, zero-dependency 2D/3D linear algebra and geometry math library for Fero, designed for GPU rendering, simulation, and games.

## Highlights

- **Vectors**: `Vec2`, `Vec3`, `Vec4` (`f32`), `DVec2`, `DVec3`, `DVec4` (`f64`), `IVec2`, `IVec3`, `IVec4` (`i32`), `UVec2`, `UVec3`, `UVec4` (`u32`) with full operator, indexing, `From`/`AsRef`, `Sum`/`Product`, and comparison mask parity.
- **Boolean Masks**: `BVec2`, `BVec3`, `BVec4` with bitwise ops (`&`, `|`, `^`, `!`), `any`, `all`, `bitmask`, and branchless `select`.
- **Matrices** (column-major, `#[repr(C)]`, matching WGSL/Metal/Vulkan/HLSL): `Mat2`, `Mat3`, `Mat4` (`f32`) and `DMat2`, `DMat3`, `DMat4` (`f64`) with perspective/orthographic projections (`0..1` and `-1..1` depth ranges), `look_at`, TRS composition/decomposition, inverse, transpose, and batch slice transforms (`mul_vec4_slice`, `transform_point3_slice`, `transform_vector3_slice`).
- **SIMD Acceleration**: `Mat4` multiplication, inversion, and batch slice transforms automatically use baseline SSE2 on `x86_64` and NEON on `aarch64` (zero runtime dispatch overhead), with automatic scalar fallback on WebAssembly and other targets.
- **Rotations & Transforms**: `Quat` / `DQuat` (axis-angle, Euler, slerp/nlerp, matrix conversion), `Affine2` / `DAffine2`, and `Affine3` / `DAffine3`.
- **Geometry**: `Rect`, `IRect`, `Aabb`, `Sphere`, `Ray`, `Plane`, and `Frustum` culling.
- **Safe GPU-ready memory layout**: All numeric core types are `#[repr(C)]` and implement the sealed [`Pod`] trait for safe zero-copy `as_bytes()` and `slice_as_bytes()` buffer uploads.
- **Scalar helpers**: [`Float`] extension trait (`lerp`, `smoothstep`, `remap`, `approx_eq`) for `f32` and `f64`, plus free-function helpers.

## Quick Example

```fero
use math::{Mat4, Quat, Vec3, slice_as_bytes, vec3};

let eye = vec3(0.0, 2.0, 5.0);
let view = Mat4::look_at_rh(eye, Vec3::ZERO, Vec3::Y);
let proj = Mat4::perspective_rh(60.0f32.to_radians(), 16.0 / 9.0, 0.1, 100.0);
let model = Mat4::from_rotation_translation(
    Quat::from_rotation_y(45.0f32.to_radians()),
    vec3(1.0, 0.0, 0.0),
);
let mvp = proj * view * model;
let bytes: &[u8] = slice_as_bytes(&[mvp]);
assert_eq!(bytes.len(), 64);
```

## License

MIT

## Feature Flags

- `serde` *(off by default)*: Enables `serde::Serialize` and `serde::Deserialize` for all vector, mask, matrix, quaternion, affine, and geometry types.
