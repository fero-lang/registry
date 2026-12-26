# light2d

2D dynamic lighting descriptors, feathered segment lights, ambient day/night curves, Dual-Kawase HDR bloom settings, sRGB-to-linear hex color helpers, and exact 2D supercover DDA tile-grid shadow raycasting for Fero games.

## Quick Start

```fero
use light2d::{AmbientLight, BloomConfig, Light2d, LightKind, shadow};

fn main() {
    // GPU-packed 48-byte light descriptors (3 x vec4<f32>)
    let torch = Light2d::point(10.0, 10.0, 6.0, 0xfbbf24, 1.2).with_inner_falloff(0.25);
    let beam = Light2d::segment(0.0, 0.0, 5.0, 0.0, 2.0, 0x38bdf8, 1.5);
    assert_eq!(torch.kind(), LightKind::Point);
    assert_eq!(beam.kind(), LightKind::Segment);

    // Day/night ambient tint with weather dimming
    let dusk = AmbientLight::daylight(0.5, 0.9);
    let uniform_vec4 = dusk.to_array();
    assert!(uniform_vec4[0] > 0.5);

    // Dual-Kawase bloom settings
    let bloom = BloomConfig::default();
    assert_eq!(bloom.passes, 3);

    // Supercover 2D DDA line-of-sight shadow test
    let visible = shadow::has_line_of_sight(0.5, 0.5, 5.5, 0.5, |tx, _| tx == 3);
    assert!(!visible);
}
```

## API Overview

- **`Light2d` & `LightKind`**: `#[repr(C)]` 48-byte (`3 x [f32; 4]`) descriptors for point lights, directional searchlight cones, and feathered line-segment lights, with typed accessors, builders (`with_inner_falloff`, `with_linear_rgb`), and raw GPU register access (`to_raw`).
- **`AmbientLight`**: Warm dawn/dusk and cool night ambient RGB curve with clamped `daylight` and `weather_dim` inputs (`AmbientLight::daylight`, `to_array`).
- **`BloomConfig`**: Threshold, composite intensity, and pass count for Dual-Kawase HDR bloom.
- **`color`**: `unpack_srgb`, `srgb_to_linear`, and `unpack_linear_rgb` (IEC 61966-2-1 gamma conversion).
- **`shadow`**: Exact Amanatides–Woo supercover 2D DDA tile-grid `has_line_of_sight` without diagonal corner-cutting.

## Running Tests, Benchmarks, and Examples

```sh
fero test
fero bench
fero run --example day_night_shadows
fero doc --no-deps
```

## License

MIT
