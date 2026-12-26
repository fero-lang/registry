# tui

A fast, cell-grid terminal UI framework for Fero aligned with Rust's `ratatui`.

`tui` separates layout and widget rendering into a frontend-agnostic `Buffer`
cell grid so ANSI terminal frontends (`TermBackend`), deterministic snapshot
tests (`TestBackend`), and GPU/window frontends can share the exact same cell
grid and assertions.

## Features

- **Geometry & Layout (`tui::layout`)**: `Rect`, `Margin`, `Direction`,
  `Alignment`, `Constraint` (`Length`, `Min`, `Max`, `Percentage`, `Ratio`,
  `Fill`), and `Layout` with margins and inter-pane spacing.
- **Styling & Rich Text (`tui::style`, `tui::text`)**: ANSI 16, 256-color
  indexed, and 24-bit RGB `Color`; bitflag `Modifier`; composable `Style`
  patches; and Unicode-width-aware `Span`, `Line`, and `Text`.
- **Unicode Cell Grid (`tui::buffer`)**: Grapheme- and wide-character-aware
  `Cell` / `Buffer` powered by `unicode` (`str_width`, `graphemes`), automatic
  broken-half cleanup on partial CJK/Emoji overwrites, and minimal frame
  `Buffer::diff` with wide-character invalidation.
- **Backends & Double-Buffered Terminal (`tui::backend`, `tui::Terminal`, `tui::Frame`)**:
  `Backend` trait, minimal-ANSI `TermBackend` (skips redundant cursor moves and
  SGR transitions, wraps frames in `term::control::SYNC_UPDATE_BEGIN` /
  `term::control::SYNC_UPDATE_END`), deterministic `TestBackend` with
  `assert_buffer_lines`, and double-buffered `Terminal` + `Frame`.
- **Core Widgets (`tui::widgets`)**: `Widget`, `StatefulWidget`, `Block`
  (`Plain`, `Rounded`, `Double`, `Thick`), `Paragraph` (UAX #14 word & CJK
  wrapping, scroll, alignment), `List` + `ListState`, `Scrollbar` +
  `ScrollbarState`, and `Clear`.

## Quick Start

Add `tui` to your `fero.toml`:

```toml
[dependencies]
tui = "0.3"
```

Render to a real ANSI terminal using `Terminal` and `TermBackend` (see
`examples/dashboard.fr` for a full interactive app):

```fero
use std::io;
use tui::prelude::*;

fn main() -> io::Result<()> {
    let mut terminal = Terminal::new(TermBackend::new(io::stdout()))?;
    terminal.draw(|frame| {
        let chunks = Layout::vertical(&[Constraint::Length(3), Constraint::Fill(1)])
            .split(frame.area());
        let widget = Paragraph::new("Hello, Fero!")
            .style(Style::new().fg(Color::Cyan).bold())
            .block(Block::bordered().border_type(BorderType::Rounded).title("tui"));
        frame.render_widget(widget, chunks[0]);
    })?;
    Ok(())
}
```

Or run deterministic snapshot assertions with `TestBackend`:

```fero
use tui::prelude::*;

let mut terminal = Terminal::new(TestBackend::new(20, 4)).unwrap();
terminal
    .draw(|frame| {
        let chunks = Layout::vertical(&[Constraint::Length(3), Constraint::Fill(1)])
            .split(frame.area());
        let widget = Paragraph::new("Hello, Fero!")
            .style(Style::new().fg(Color::Cyan).bold())
            .block(Block::bordered().border_type(BorderType::Rounded).title("tui"));
        frame.render_widget(widget, chunks[0]);
    })
    .unwrap();

terminal.backend().assert_buffer_lines(&[
    "╭tui───────────────╮",
    "│Hello, Fero!      │",
    "╰──────────────────╯",
    "                    ",
]);
```

## Example

Run the included dashboard example (interactively or as a headless snapshot):

```sh
fero run --example dashboard
fero run --example dashboard -- --snapshot
```

## Feature Flags

| Feature | Default | Description |
| :--- | :---: | :--- |
| `term` | Yes | Enables `TermBackend` backed by the `term` crate. Disable with `default-features = false` for headless, GPU, or `js-wasm32` frontends. |

## License

MIT — see [LICENSE](LICENSE).
