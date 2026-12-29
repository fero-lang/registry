# render3d

Reusable AAA top-down & 3/4 PBR and stylized cel-shaded 3D renderer for Fero built on top of `gpu`, `gltf`, `anim3d`, and `math`.

## Features

- **Configurable Directional Shadow Mapping (`Depth32Float`, default 4096×4096)**: Texel-snapped orthographic shadow frustum centered on `scene.camera.target`, 16-tap rotated Poisson PCF soft shadow filtering, slope-scaled normal and depth bias, full support for static-instanced, skeletal-skinned, double-sided, and alpha-cutout foliage shadow casters, and configurable shadow resolution (`Render3d::with_config` + `Render3dConfig::with_shadow_map_size`) for lighter `1024`/`2048` browser WebGPU/WebGL2 and integrated-GPU budgets.
- **Depth-Based SSAO Contact & Crevice Occlusion**: Full-resolution view-space dual-ring horizon AO pass reading the `Depth32Float` scene depth buffer (`Scene3d::ao_strength`, default `0.65`) to ground structures and props onto terrain while preserving bright HDR emissives.
- **Cook-Torrance GGX PBR, Stylized Cel/Toon Shading, & Optional Studio IBL**:
  - Hardware-instanced rigid meshes (`anim3d::Vertex3d` + per-instance transform, tint, and HDR emissive) and skeletal-skinned meshes (`anim3d::SkinnedVertex3d`, up to 64 bones per draw; a mesh that uses more is refused on upload).
  - Gram-Schmidt tangent-space normal mapping with mipmaps (`gpu::Queue::write_texture_with_mips`) and 16× anisotropic filtering.
  - glTF ORM `mr_tex` convention (`R = baked AO`, `G = roughness`, `B = metallic`).
  - Optional stylized cel/toon shading (`Scene3d::toon_strength`, `Scene3d::rim_strength`, `Scene3d::saturation`) and screen-space cel-ink silhouette outlines (`Scene3d::outline_strength`).
  - Optional procedural HDR Studio IBL (`Scene3d::studio_ibl_strength`) with multi-softbox key/fill strips, horizon band, and negative-fill contrast for crisp polished metals.
  - Alpha-cutout (`Material3d::alpha_cutoff`) and two-sided (`Material3d::double_sided`) foliage support with automatic back-face normal flipping.
  - Up to 32 dynamic point and spotlight cones with crisp smoothstep penumbras.
- **Selective HDR Bloom, ACES Filmic Tonemapping, & FXAA 3.11**: Renders into `Rgba16Float`, extracts HDR emissives (`bloom_threshold = 1.35`, `bloom_intensity = 0.32`) into a quarter-resolution target with separable 9-tap Gaussian blur X/Y, tonemaps into the caller's `TextureFormat` (`Rgba8Unorm`, `Bgra8Unorm`, `Rgba8UnormSrgb`, or `Bgra8UnormSrgb`), and applies optional NVIDIA FXAA 3.11 fullscreen anti-aliasing (`Scene3d::fxaa_enabled`, enabled by default).
- **Direct glTF 2.0 / `.glb` Asset Upload**: `Render3d::upload_gltf_doc(&GltfDocument) -> LoadedGltf` (including `AlphaMode::Mask` cutoff preservation and separate occlusion maps; emissive textures and `AlphaMode::Blend` are not supported).

## Quick Start

```fero
use anim3d::{Camera3d, box_mesh};
use gpu::{
    Backends, CommandEncoderDescriptor, DeviceDescriptor, Extent3d, Instance,
    RequestAdapterOptions, TextureDescriptor, TextureDimension, TextureFormat, TextureUsages,
    TextureViewDescriptor,
};
use math::{Mat4, Vec3};
use render3d::{Instance3d, Material3d, Render3d, Scene3d};

let instance = Instance::new(Backends::PRIMARY);
let adapter = instance
    .request_adapter(&RequestAdapterOptions::default())
    .unwrap();
let (device, queue) = adapter
    .request_device(&DeviceDescriptor::default())
    .unwrap();

let mut renderer = Render3d::new(&device, &queue, TextureFormat::Rgba8Unorm).unwrap();
let mesh = renderer.upload_mesh(&box_mesh(2.0, 2.0, 2.0)).unwrap();
let mat = renderer
    .upload_material(&Material3d::metal([0.7, 0.78, 0.85], 0.35))
    .unwrap();

let mut scene = Scene3d::new(Camera3d::tactical_perspective(Vec3::ZERO, 16.0));
scene.add_instance(Instance3d::new(mesh, mat, Mat4::IDENTITY));

let out_tex = device
    .create_texture(&TextureDescriptor {
        label: Some("out"),
        size: Extent3d::d2(800, 450),
        mip_level_count: 1,
        sample_count: 1,
        dimension: TextureDimension::D2,
        format: TextureFormat::Rgba8Unorm,
        usage: TextureUsages::RENDER_ATTACHMENT,
    })
    .unwrap();
let out_view = out_tex.create_view(&TextureViewDescriptor::default()).unwrap();

let mut encoder = device.create_command_encoder(&CommandEncoderDescriptor::default());
renderer
    .render(&device, &queue, &mut encoder, &out_view, 800, 450, &scene)
    .unwrap();
queue.submit(vec![encoder.finish()]).unwrap();
```

## Example

```sh
fero run --example basic_pbr
```

## License

MIT
