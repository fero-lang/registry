# canvas

Cross-platform, GPU-accelerated 2D vector graphics, charts, and HUD drawing library for Fero — inspired by HTML5 Canvas 2D and built natively on [`gpu`](https://github.com/fero-crates/gpu), [`math`](https://github.com/fero-crates/math), [`image`](https://github.com/fero-crates/image), [`font`](https://github.com/fero-crates/font), and [`text`](https://github.com/fero-crates/text).

## Highlights

- **Analytic GPU SDF Primitives**: Resolution-independent anti-aliased rounded rectangles, crisp borders, circles, and soft drop shadows in a single instanced GPU pass.
- **2D Vector Path Tessellation**: `move_to`, `line_to`, `quad_to`, `cubic_to`, `arc`, `arc_to`, `circle`, `ellipse`, `ellipse_arc`, `round_rect`, `polygon`, fills of any outline, also one that crosses itself (`FillRule::NonZero` / `FillRule::EvenOdd`), `is_point_in_path` / `is_point_in_stroke` hit-testing, and anti-aliased stroke expansion with line caps (`Butt`, `Round`, `Square`), joins (`Miter`, `Bevel`, `Round`), and dash patterns.
- **Canvas 2D State Machine**: `save` / `restore`, 2D affine transforms (`translate`, `rotate`, `scale`), rectangular & arbitrary nested path clipping (`clip_rect`, `clip`, `clip_path`), `global_alpha`, `BlendMode` (`SourceOver`, `Additive`, `Multiply`, `Screen`), automatic generalized drop shadows (`set_shadow` on shapes, paths, images, and text), linear / radial / conic gradients, tiled texture patterns (`Paint::Pattern` with `Repeat` / `RepeatX` / `RepeatY` / `NoRepeat`), and exact painter's-order batch merging.
- **Built-in Charts (`canvas::chart`)**: Ready-to-use `line_chart` (multi-series with translucent area fill), `bar_chart`, `donut_chart`, and `radar_chart` for game HUDs and telemetry dashboards.
- **HiDPI Typography & GPU Sprites**: Integrated `font` + `text::GlyphAtlas` text rendering (`draw_text`, `measure_text`, and zero-relayout `draw_text_layout` for pre-wrapped `font::TextLayout` blocks), plus rounded GPU texture sprites via `image::Image`.
- **Cross-Platform**: Runs on Metal (macOS), Direct3D 12 (Windows), Vulkan (Linux/Windows), and WebGPU (`js-wasm32`).

### Good to know

- Rectangles, rounded rectangles, circles (all of them under a transform without rotation), strokes and text have smooth edges. Filled paths do not: each pixel is inside or outside. Draw a thin stroke of the same color around a path to smooth it.
- `stroke_rect`, `stroke_round_rect` and `stroke_circle` draw the line inside of the shape. `stroke_path` draws it in the middle of the outline, as HTML5 does.
- A transform moves and scales text, but letters always stand upright.
- A half-transparent stroke that crosses itself is painted twice at the crossing.
- Calls with NaN or infinite coordinates draw nothing.

## Quick Start

```fero
use canvas::prelude::*;

let mut ctx = Canvas::new(1280.0, 800.0);
ctx.draw_shadow(
    Rect::new(40.0, 40.0, 320.0, 180.0),
    14.0,
    18.0,
    Color::rgba(0.0, 0.0, 0.0, 0.45),
);
ctx.fill_round_rect(
    Rect::new(40.0, 40.0, 320.0, 180.0),
    14.0,
    Paint::linear_gradient(
        40.0,
        40.0,
        360.0,
        220.0,
        Color::hex(0x162038),
        Color::hex(0x0E1526),
    ),
);
ctx.stroke_round_rect(
    Rect::new(40.0, 40.0, 320.0, 180.0),
    14.0,
    Paint::color(Color::CYAN.with_alpha(0.45)),
    1.5,
);
ctx.draw_text("GAME TELEMETRY", 60.0, 62.0, 18.0, Color::WHITE);

// Upload & render onto any `gpu::RenderPass`:
// renderer.prepare(&device, &queue, &ctx, scale_factor)?;
// renderer.render(&mut rpass);
```

## Interactive Example

Run the live animated Game HUD & Telemetry Dashboard:

```sh
fero run --example dashboard
```

Or capture a headless 1280×800 GPU snapshot:

```sh
fero run --example dashboard -- --snapshot preview.ppm
```

Or render a pure-CPU headless telemetry chart sheet without a GPU or window:

```sh
fero run --example software_chart --no-default-features --features software,font -- chart.ppm
```

## Feature Flags

| Feature | Default | Description |
| :--- | :---: | :--- |
| `gpu` | Yes | Enables `CanvasRenderer` backed by `gpu` (Metal / DX12 / Vulkan / WebGPU); implies `image`. |
| `text` | Yes | Enables HiDPI TrueType/OpenType GPU text rendering via `font` + `text::GlyphAtlas` (implies `font` and `gpu`). |
| `software` | No | Enables pure-CPU `SoftwareRenderer` rasterizing any `Canvas` into an `image::Image` with zero GPU dependency; implies `image`. |
| `font` | No | Enables CPU TrueType font loading, `Canvas::draw_text_layout`, and text rendering for `SoftwareRenderer` without requiring `gpu`. |
| `image` | No | Enables `image::Color` conversion (`Color::from_image_color`) and `image::Image` integration (automatically enabled by `gpu` and `software`). |

Pure-CPU headless chart/image export (zero GPU dependency):

```toml
[dependencies]
canvas = { version = "0.3.0", default-features = false, features = ["software", "font"] }
```

Lightweight CPU-only `Canvas` command recorder and tessellator:

```toml
[dependencies]
canvas = { version = "0.3.0", default-features = false }
```

## License

MIT
