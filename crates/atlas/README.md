# atlas

Zero-dependency 2D texture atlas packing for Fero games, UI frameworks, and font renderers, with optional `gpu` and `serde` features.

## Features

- **Zero-dependency CPU core**: works in offline asset pipelines, software renderers, games, and WebAssembly without pulling in GPU or image codec dependencies.
- **Dynamic online allocators**:
  - `ShelfAllocator`: fast row-based allocator with individual `deallocate`, adjacent free-span coalescing, trailing shelf reclamation, and non-destructive `grow`.
  - `GuillotineAllocator`: 2D guillotine bin packer with `BestShortSideFit` / `BestLongSideFit` / `BestAreaFit`, optional 90-degree rotation, fixpoint free-rectangle merging, and non-destructive `grow`.
- **Offline multi-page batch packer (`PackOptions::pack`)**: sorts heterogeneous sprite sizes, picks compact power-of-two or tight dimensions, supports multi-page spilling, and pairs with `AtlasManifest`.
- **Format-agnostic pixel blitting & edge extrusion (`BlitTarget::blit_subimage`, `BlitSource::extrude_packed_patch`)**: copies upright or 90-degree rotated images and duplicates border texels to eliminate bilinear filtering and mipmap bleed.
- **Optional `serde` feature**: `Serialize` / `Deserialize` for rectangles, UVs, options, and `AtlasManifest`.
- **Optional `gpu` feature**: format-agnostic `GpuAtlas` (`Rgba8UnormSrgb`, `R8Unorm`, `Rgba16Float`, etc.) with incremental `write_texture` uploads, automatic border extrusion, and zero-reupload GPU-to-GPU `grow`.

## Usage

```toml
[dependencies]
atlas = "0.2.0"
# Or with optional features:
# atlas = { version = "0.2.0", features = ["gpu", "serde"] }
```

```fero
use atlas::{AllocatorOptions, GuillotineAllocator, PackItem, PackOptions};

let mut alloc = GuillotineAllocator::with_options(
    512,
    512,
    AllocatorOptions {
        padding: 1,
        extrude: 1,
        alignment: 1,
        allow_rotation: true,
    },
);
let sprite = alloc.allocate(64, 96).unwrap();
let uv = sprite.uv(alloc.width(), alloc.height());
assert!(alloc.deallocate(sprite.id));

let items = [
    PackItem::new("hero", 64, 96),
    PackItem::new("coin", 32, 32),
    PackItem::new("banner", 256, 48),
];
let packed = PackOptions::default().pack(&items);
assert_eq!(packed.pages.len(), 1);
```

## Example

```sh
fero run --example sprite_pack
```

## License

MIT
