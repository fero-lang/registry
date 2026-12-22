# imui

Modern, deeply customizable immediate-mode UI library for Fero games and tools — built on [`canvas`](https://github.com/fero-crates/canvas) with cross-frame persistent memory, smooth animations, flexible layouts, and a pluggable `StylePainter` trait.

## Three-Tier Customization

1. **Declarative `Theme` Tokens**: Customize `Palette` and `Metrics` (including `anim_speed` & `popup_anim_speed`), switch minimalist built-in presets (`Theme::dark()`, `Theme::light()`), or override styles locally with `ui.with_theme(...)` / `ui.with_accent(...)`.
2. **Pluggable `StylePainter` Trait**: Implement `StylePainter` (including `paint_combo_popup` and the built-in `self.draw_nine_slice(...)` helper for seamless 9-slice RPG textures) and install it via `ctx.set_painter(MySkin)` to transform visual craft (e.g. Minimalist → Refined Glass → Gilded Luxury) without touching layout or interaction logic.
3. **Custom `canvas` Escape Hatch**: Use `ui.custom(id, w, h, |canvas, rect, resp| ...)` to embed live `canvas::chart::*` charts, minimaps, or vector art inside any `imui` layout — and display offscreen 3D `gpu::Texture` renders via `ui.image(...)`.

## Built-in Widgets

- **Containers & Data**: `panel`, draggable/collapsible/resizable `window` & `window_closable`, animated `modal`, `group`, `column`, `row`, `grid`, `indent`, `scroll_area`, `virtual_list` (100k+ rows in `O(visible)`), virtualized `table` (`TableColumn`), `split_horizontal` / `split_vertical`, `collapsing`, `tabs`, `separator`
- **Controls & Text**: `button`, `primary_button`, `ghost_button`, `danger_button`, `checkbox`, `toggle`, `radio`, `selectable`, `slider`, `slider_int`, `drag_value`, `color_edit`, `combo_box` (animated overlay popup), `context_menu` (right-click overlay), `text_input` & `text_area` (drag selection, `Shift+Arrow`, `Tab` focus cycling, clipboard, live IME preedit), `tooltip`
- **Display & Animation**: `heading`, `label`, `label_wrapped` (word & CJK line wrap), `muted`, `badge`, `progress_bar`, `image`, `custom`, `animate` / `animate_bool` / `animate_eased` (`Easing`)

## Quick Start

```fero
use imui::prelude::*;

let mut ui_ctx = Context::new();
let mut volume = 0.75f32;
let mut vsync = true;
let mut name = "Hero".to_string();

let canvas = ui_ctx.run(800.0, 600.0, 1.0 / 60.0, |ui| {
    ui.panel("settings", Rect::new(24.0, 24.0, 300.0, 260.0), Some("SETTINGS"), |ui| {
        ui.slider("Master Volume", &mut volume, 0.0, 1.0);
        ui.toggle("VSync", &mut vsync);
        ui.text_input("player_name", "Enter name...", &mut name);
        if ui.primary_button("Apply").clicked {
            // apply settings
        }
    });
});
// Render `canvas` via `canvas::CanvasRenderer` (GPU) or `canvas::SoftwareRenderer` (CPU)
```

## Interactive Example

Run the live Fero IMUI Studio (switch live between **Minimal Dark**, **Minimal Light**, **Refined** frosted glass, and **Luxury** gilded Art Deco `StylePainter` skins):

```sh
fero run --example studio
```

## Feature Flags

| Feature | Default | Description |
| :--- | :---: | :--- |
| `window` | Yes | Enables `InputState::handle_window_event` for `window::Event`. |
| `gpu` | Yes | Enables `canvas/gpu`, `canvas/text`, and `font` measurement. |
| `software` | No | Enables pure-CPU `canvas/software` + `font` rendering with zero GPU dependency. |
| `font` | No | Enables `Context::run_with_fonts` for exact TrueType text measurement. |

## License

MIT
