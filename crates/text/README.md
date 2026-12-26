# text

Cross-platform GPU text rendering for Fero built on [`atlas`](https://github.com/fero-crates/atlas), [`font`](https://github.com/fero-crates/font), [`gpu`](https://github.com/fero-crates/gpu), [`lru`](https://github.com/fero-crates/lru), and [`math`](https://github.com/fero-crates/math).

## Features

- **Dynamic `R8Unorm` Glyph Atlas (`GlyphAtlas` + `AtlasAllocator`)**: Shelf bin packer with 1-texel bleed padding + O(1) `lru::LruCache` recency tracking, on-demand glyph rasterization, incremental `Queue::write_texture` uploads, automatic atlas growth (`1024 -> 2048 -> 4096`), and safe reset on overflow.
- **Single-Draw-Call Instanced Batching (`TextRenderer`)**: Draws all queued `TextArea` or pre-computed `PreparedLayout` blocks in a single `pass.draw(6, glyph_count, 0, 0)` call with per-glyph RGBA color and per-area screen-space `ClipRect`.
- **HiDPI Retina Support**: Pass `window.scale_factor()` to `prepare(...)` to rasterize crisp physical-pixel glyphs with 1/4-pixel horizontal subpixel positioning.
- **Unified Alpha & Signed Distance Field (SDF) WGSL Shader**: Built-in pure WGSL shader compiling automatically across Metal, Direct3D 12, Vulkan, and WebGPU — switch between `TextRenderMode::Alpha` (sharp UI/editor text) and `TextRenderMode::Sdf` (smooth zoomed / 3D transformed text via `set_transform(Mat4)`).

## Quick Start

```toml
[dependencies]
text = "0.3.1"
```

```fero
use font::{FontCollection, LayoutOptions, TextStyle};
use math::Vec4;
use text::{TextArea, TextRenderer, TextRendererConfig};

let mut renderer = TextRenderer::new(&device, surface_format, TextRendererConfig::default())?;
renderer.prepare(
    &device,
    &queue,
    &fonts,
    (width, height),
    scale_factor,
    &[TextArea {
        text: "Hello Fero GPU!",
        x: 24.0,
        y: 24.0,
        color: Vec4::ONE,
        style: TextStyle::default(),
        options: LayoutOptions::default(),
        clip_rect: None,
    }],
)?;
// Inside your gpu::RenderPass:
renderer.render(&mut pass);
```

## License

MIT
