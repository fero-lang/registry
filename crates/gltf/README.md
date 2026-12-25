# gltf

Pure-Fero glTF 2.0 and `.glb` loader and builder.

## Features

- **GLB & glTF 2.0 Loading** (`GltfDocument::from_glb`, `GltfDocument::from_gltf_slice`, `GltfDocument::from_file`, plus top-level `load_glb`, `load_gltf_slice`, `load_file`): decodes binary `.glb` containers and `.gltf` JSON assets with embedded base64 data URIs or relative external `.bin` / image files.
- **Full Accessor Decoding**: `BYTE`, `UNSIGNED_BYTE`, `SHORT`, `UNSIGNED_SHORT`, `UNSIGNED_INT`, and `FLOAT` components across `SCALAR`, `VEC2`, `VEC3`, `VEC4`, `MAT2`, `MAT3`, and `MAT4`, with `byteStride`, normalized integer decoding, and sparse accessor overrides.
- **PBR Materials & Images**: base color, metallic-roughness, normal, emissive, occlusion textures and factors, alpha modes (`Opaque`, `Mask`, `Blend`), and embedded/external PNG/JPEG/WebP image decoding to RGBA8 via `image`.
- **Scene Graph, Skinning & Animation**: local/world `math::Mat4` transforms, skeletal `joints` + `inverse_bind_matrices`, and `Step` / `Linear` / `CubicSpline` animation samplers with evaluation helpers.
- **Programmatic GLB Building** (`GlbBuilder`, `GltfDocument::to_glb`, `write_glb`): pack meshes, materials, PNG-encoded RGBA textures, nodes, skins, and animations into spec-compliant glTF 2.0 `.glb` binaries.

## Quick Start

```fero
use gltf::{GlbBuilder, GltfDocument, GltfMaterial, GltfNode, GltfPrimitive};

let mut builder = GlbBuilder::new();
let mat = builder.add_material(GltfMaterial {
    base_color_factor: [0.8, 0.2, 0.1, 1.0],
    ..GltfMaterial::default()
});
let mesh = builder.add_primitive_mesh(
    Some("Triangle".to_string()),
    GltfPrimitive {
        positions: vec![[0.0, 0.0, 0.0], [1.0, 0.0, 0.0], [0.0, 1.0, 0.0]],
        indices: vec![0, 1, 2],
        material: Some(mat),
        ..GltfPrimitive::default()
    },
);
builder.add_node(GltfNode {
    name: Some("Root".to_string()),
    mesh: Some(mesh),
    ..GltfNode::default()
});

let glb = builder.build().unwrap();
let doc = GltfDocument::from_glb(&glb).unwrap();
let roundtrip = doc.to_glb().unwrap();
assert_eq!(GltfDocument::from_glb(&roundtrip).unwrap(), doc);
```

## Example

Run the round-trip GLB showcase:

```sh
fero run --example roundtrip_glb
```

## License

MIT
