# render3d

Reusable AAA top-down & 3/4 PBR 3D renderer for Fero built on top of `gpu`, `gltf`, `anim3d`, `math`, and `image`.

## Features

- **Configurable Directional Shadow Mapping (`Depth32Float`, default 4096×4096)**: Texel-snapped orthographic shadow frustum centered on `scene.camera.target`, 16-tap rotated Poisson PCF soft shadow filtering, slope-scaled normal and depth bias, full support for static-instanced, skeletal-skinned, double-sided, and alpha-cutout foliage shadow casters, and configurable shadow resolution (`Render3d::with_config` + `Render3dConfig::with_shadow_map_size`) for lighter `1024`/`2048` browser WebGPU/WebGL2 and integrated-GPU budgets.
- **Depth-Based SSAO Contact & Crevice Occlusion**: Full-resolution view-space dual-ring horizon AO pass reading the `Depth32Float` scene depth buffer (`Scene3d::ao_strength`, default `0.65`) to ground every wall, turret base, pipe, pebble mound, and bush onto the terrain while preserving bright HDR emissives.
- **High-Contrast Wet/Metallic Cook-Torrance GGX PBR + Optional Studio IBL**:
  - Hardware-instanced rigid meshes (`anim3d::Vertex3d` + per-instance transform, tint, and HDR emissive) and skeletal-skinned meshes (`anim3d::SkinnedVertex3d`, up to 64 bones per draw).
  - Gram-Schmidt tangent-space normal mapping with mipmaps (`gpu::Queue::write_texture_with_mips`) and 16× anisotropic filtering.
  - glTF ORM `mr_tex` convention (`R = baked AO`, `G = roughness`, `B = metallic`) for glistening wet mud alongside matte dry sand.
  - Optional procedural HDR Studio IBL (`Scene3d::studio_ibl_strength`) with multi-softbox key/fill strips, horizon band, and negative-fill contrast for crisp polished metals.
  - Alpha-cutout (`Material3d::alpha_cutoff`) and two-sided (`Material3d::double_sided`) foliage support with automatic back-face normal flipping.
  - Up to 32 dynamic point and spotlight cones with crisp smoothstep penumbras and strong wet/metallic GGX specular response for dramatic night headlamps.
- **Selective HDR Bloom & ACES Filmic Tonemapping**: Renders into `Rgba16Float`, extracts HDR emissives (`bloom_threshold = 1.35`, `bloom_intensity = 0.32`) into a quarter-resolution target with separable 9-tap Gaussian blur X/Y, and tonemaps directly into the caller's `TextureFormat` (`Rgba8Unorm`, `Bgra8Unorm`, `Rgba8UnormSrgb`, or `Bgra8UnormSrgb`).
- **Direct glTF 2.0 / `.glb` Asset Upload**: `Render3d::upload_gltf_doc(&GltfDocument) -> LoadedGltf` (including `AlphaMode::Mask` cutoff preservation).

## Example

```sh
fero check --example basic_pbr
```
