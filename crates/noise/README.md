# noise

Fast, zero-dependency, 100% safe pure-Fero procedural noise library for graphics, terrain generation, shaders, and games.

## Highlights

- **Perlin Noise (`Perlin`)**: 2D and 3D improved gradient noise with quintic interpolation (`6t^5 - 15t^4 + 10t^3`) and native periodic lattice wrapping for seamless tiling.
- **Simplex Noise (`Simplex`)**: 2D, 3D, and 4D Simplex noise with isotropic gradients, 4D Clifford-torus mapping for distortion-free 2D seamless tiling, and C2 variance-preserving 3D tiling.
- **Worley / Cellular Noise (`Worley`)**: 2D and 3D Voronoi/cellular noise with configurable distance metrics (`Euclidean`, `EuclideanSquared`, `Manhattan`, `Chebyshev`), return types (`Distance`, `Distance2`, `Distance2Sub`, `Distance2Add`, `Distance2Mul`, `CellValue`), jitter control, raw `F1`/`F2` evaluation, and native periodic cell wrapping.
- **FBM Fractal Layering (`Fbm`)**: Multi-octave fractal Brownian motion (`Standard`, `Billow`, `Ridged`) composable over any `Noise2`/`Noise3`/`TileableNoise2`/`TileableNoise3` source with configurable octaves, frequency, lacunarity, persistence, and normalization.
- **Seamless Tileable Mode (`Tileable2`, `Tileable3`, `TileableNoise2`, `TileableNoise3`)**: Native tileable evaluation on all generators and FBM, adapter wrappers that expose any tileable generator as `Noise2`/`Noise3`, and 2D/3D tileable grid sampling helpers.

## Quick Example

```fero
use noise::{Fbm, FractalMode, Noise2, Perlin, Simplex, Tileable2, TileableNoise2, Worley, ReturnType};

// 2D Simplex noise
let simplex = Simplex::new(42);
let v = simplex.sample2(1.25, -0.75);
assert!(v >= -1.0 && v <= 1.0);

// Multi-octave FBM over Perlin with seamless tiling
let fbm = Fbm::new(Perlin::new(7))
    .with_octaves(5)
    .with_lacunarity(2.0)
    .with_persistence(0.5);
let a = fbm.sample2_tileable(0.3, 1.4, 4.0, 4.0);
let b = fbm.sample2_tileable(4.3, 5.4, 4.0, 4.0);
assert!((a - b).abs() < 1e-12);

// Wrap as a standard Noise2 with fixed period
let tiled = Tileable2::new(Fbm::new(simplex).with_mode(FractalMode::Ridged), 8.0, 8.0);
let _sample = tiled.sample2(0.0, 0.0);

// Worley cellular cracks (F2 - F1)
let worley = Worley::new(99).with_return_type(ReturnType::Distance2Sub);
let cell = worley.sample2_tileable(2.5, 1.5, 4.0, 4.0);
assert!(cell >= -1.0 && cell <= 1.0);
```

## License

MIT
