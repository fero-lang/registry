# layout

Fast, zero-dependency CSS **Flexbox**, **Grid**, and **Block** layout engine for Fero — engineered for both **immediate-mode UIs** (zero-allocation per-frame rebuilding) and **retained-mode GUIs** (dirty-flag incremental caching and a minimal zero-copy adapter trait).

## Highlights

- **Full Taffy-compatible CSS Property Coverage**:
  - **Flexbox**: `Row`/`Column`/`RowReverse`/`ColumnReverse`, `NoWrap`/`Wrap`/`WrapReverse`, `flex_grow`, `flex_shrink`, `flex_basis`, `justify_content`, `align_items`, `align_self`, `align_content`, `Baseline`, `gap`, `margin: auto`, `aspect_ratio`, `BoxSizing::BorderBox | ContentBox`.
  - **CSS Grid**: `px`, `%`, `fr`, `auto`, `min-content`, `max-content`, `fit-content`, `minmax`, `repeat(Count | AutoFill | AutoFit)`, explicit & negative line indices, spanning items, `Row`/`Column`/`RowDense`/`ColumnDense` auto-placement, implicit tracks, and `justify/align` alignment.
  - **CSS Block & Positioning**: Vertical flow, CSS 2.1 margin collapsing, horizontal `margin: auto` centering, `text_align`, `Position::Relative` / `Position::Absolute`, `Overflow::Scroll` scrollbar gutter, and `Display::None`.
  - **Error-free Cumulative Pixel Rounding**: Eliminates 1px seams between adjacent fractional siblings.
- **Two Modes on One Fast Arena (`LayoutTree`)**:
  - **Immediate-Mode**: `tree.clear()` retains arena & child-vector capacities for zero-allocation per-frame rebuilds using `scope(...)` / `begin(...)` / `end()` / `leaf(...)`.
  - **Retained-Mode**: `new_leaf`, `new_with_children`, `set_style`, `add_child`, `remove`, `mark_dirty`, backed by a 9-slot per-node `LayoutCache`.
- **Minimal Low-Level Trait (`LayoutView`)**: Plug any existing DOM, ECS, or widget tree into `LayoutView::compute_root_layout` by implementing just 5 required methods (`child_count`, `child_at`, `style`, `layout`, `set_layout`).
- **Lean Non-Grid Nodes**: Container-level `GridTemplate` vectors are stored behind `Option<Box<GridTemplate>>`, so Flexbox/Block/IMGUI nodes incur zero heap allocations.

## Quick Start

```fero
use layout::prelude::*;

let mut tree: LayoutTree = LayoutTree::new();
let mut content = None;

let root = tree.scope(
    Style::column().size_px(800.0, 600.0).gap_px(8.0).padding_px(12.0),
    |t| {
        t.leaf(Style::default().height(px(48.0)));
        t.scope(Style::row().grow(1.0).gap_px(8.0), |t| {
            t.leaf(Style::default().width(px(200.0)));
            content = Some(t.leaf(Style::default().grow(1.0)));
        });
    },
);

tree.compute_layout(
    root,
    Size::new(AvailableSpace::Definite(800.0), AvailableSpace::Definite(600.0)),
)
.unwrap();

let rect = tree.layout(content.unwrap()).unwrap().rect();
assert_eq!(rect.width, 568.0);
assert_eq!(rect.height, 520.0);
```

## Examples

```sh
fero run --example dashboard
fero run --example custom_view
```

## License

MIT
