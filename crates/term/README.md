# term

Cross-platform terminal colors, styling, TTY detection, ANSI control, raw mode, and input events.

Part of the official [fero-crates](https://github.com/fero-crates) ecosystem for the [Fero](https://fero-lang.github.io/fero) programming language.

## Features

- **Styling & colors (`term::style`)**: 16-color, 256-color, and 24-bit RGB truecolor styles, `Stylize` trait, `Styled<T>`, and ANSI stripping (`Style::strip_ansi`, `Style::visible_len`).
- **TTY & capability detection (`term::detect`)**: `is_terminal`, `color_level`, `supports_color`, `should_color`, Windows VT enabling, and terminal `size()`.
- **ANSI control sequences (`term::control`)**: cursor movement, cursor shapes (`CURSOR_BLOCK`, `CURSOR_BAR`, `CURSOR_UNDERLINE`, `CURSOR_DEFAULT`), screen/line clearing, alternate screen, mouse tracking (`MOUSE_ENABLE` / `MOUSE_DISABLE`), bracketed paste, focus events, synchronized output (`DECSET 2026`), Kitty keyboard protocol (`CSI >1u` / `CSI <u`), window title, and OSC 8 hyperlinks.
- **Raw mode (`term::raw`)**: cross-platform `RawModeGuard` (`RawModeGuard::enter()`, `enable()`, `disable()`, `is_enabled()`) and `term::raw` helpers (Windows Win32 console modes, Linux/macOS `termios`, JS/Wasm stub).
- **Input events (`term::event`)**: cross-platform `poll(timeout)` and `read()` for keyboard, mouse, paste, resize, and focus events, plus a pure-Fero stateful `EventParser` supporting UTF-8, `Ctrl`/`Alt` combos, CSI/SS3, Kitty `CSI u`, SGR mouse, focus, and bracketed paste.

## Usage

Add `term` to your `fero.toml`:

```toml
[dependencies]
term = "0.3.0"
```

### Styling

```fero
use term::{Stream, Style, Stylize, detect};

let use_color = detect::supports_color(Stream::Stderr);
let err = Style::new().red().bold();
eprintln!("{} something went wrong", err.paint_if(use_color, "error:"));
println!("{}", "ok".green().bold().for_stream(Stream::Stdout));
```

### Raw Mode & Events

```fero
use std::time::Duration;
use term::{Event, KeyCode, RawModeGuard, event};

fn run() -> std::io::Result<()> {
    let _guard = RawModeGuard::enter()?;
    loop {
        if event::poll(Duration::from_millis(100))? {
            match event::read()? {
                Event::Key(k) if k.code == KeyCode::Esc => break,
                Event::Resize(cols, rows) => {
                    let _ = (cols, rows);
                }
                _ => {}
            }
        }
    }
    Ok(())
}
```

## Documentation

API documentation is hosted on the [Fero Registry](https://fero-lang.github.io/registry/crates/term.html).

## License

MIT
