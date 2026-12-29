# font

Pure-Fero TrueType (`.ttf`), OpenType/CFF (`.otf`), and TrueType Collection (`.ttc`) font parser, analytic anti-aliased & SDF rasterizer, system font discovery, and text layout engine — with **zero C dependencies** and zero GPU coupling.

## Features

- **SFNT / TrueType / OpenType / TTC Parsing**: `head`, `hhea`, `maxp`, `hmtx`, `loca`, `glyf` (simple + quadratic Bezier + recursive compound glyphs), `CFF ` (Type 2 CharString VM with cubic Beziers, subroutines, and CID-keyed `FDArray`/`FDSelect`), `cmap` (formats 0, 4, 6, 12), `kern` (format 0), `name`, `OS/2`, and `post`.
- **Analytic Anti-Aliased Coverage Rasterizer**: Exact scanline trapezoid area coverage (`Font::rasterize_glyph`) with fractional horizontal subpixel offset support (`1/4 px` binning).
- **Signed Distance Field (SDF) Generator**: Exact point-to-segment distance + non-zero winding SDF bitmaps (`Font::rasterize_sdf`) for resolution-independent scaled or 3D GPU text.
- **Multi-Font Fallback & Text Layout (`TextLayout`)**: Fallback chains (`FontCollection`, e.g., Latin + CJK), kerning (`kern` table), line breaking by Unicode's rules (UAX #14), tab stops, alignment (`Left`/`Center`/`Right`), and cursor hit-testing / caret rect / selection rect queries (ready to pair with `window` IME APIs).
  There is no shaping (`GSUB`/`GPOS`): each code point gets one glyph from left to right, so ligatures, combined emoji, combining marks and Arabic, Hebrew or Indic text do not come out right.
- **System Font Discovery (`SystemFonts`)**: Fast metadata-only scanning of standard macOS, Windows, and Linux font directories with `load_default_sans`, `load_default_mono`, and `load_default_cjk`.

## Quick Start

```fero
use font::{FontCollection, LayoutOptions, SystemFonts, TextLayout, TextStyle};

let sys = SystemFonts::scan();
let sans = sys.load_default_sans().unwrap();
let glyph = sans.rasterize_glyph(sans.lookup_glyph('A'), 24.0, 0.0);

let mut fonts = FontCollection::from_font(sans);
if let Ok(cjk) = sys.load_default_cjk() {
    fonts.push(cjk);
}
let layout = TextLayout::compute(&fonts, "Hello 世界!", TextStyle::default(), LayoutOptions::default());
```

## License

MIT

## Feature Flags

- `cff` *(default)*: OpenType `.otf` / CFF1 Type 2 CharString outlines.
- `sdf` *(default)*: Signed Distance Field bitmap generator (`Font::rasterize_sdf`).
- `layout` *(default)*: Multi-font fallback, wrapping, alignment, and cursor hit-testing (`TextLayout`).
- `system` *(default)*: Cross-platform OS font directory scanning (`SystemFonts`).
