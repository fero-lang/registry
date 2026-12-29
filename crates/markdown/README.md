# markdown

CommonMark-inspired Markdown to HTML renderer with tables, intra-doc links, and optional multi-language syntax highlighting.

Raw HTML is shown as text, and links that would run a script (`javascript:` and the like) keep only their text unless `Opts::unsafe_links(true)` is set.

Part of the official [fero-crates](https://github.com/fero-crates) ecosystem for the [Fero](https://github.com/fero-lang/fero) programming language.

## Usage

Add `markdown` to your `fero.toml`:

```toml
[dependencies]
markdown = "0.3"
```

```fero
use markdown::{Hooks, Opts};

struct DocHooks;

impl Hooks for DocHooks {
    fn link(&self, path: &str) -> Option<String> {
        Some(format!("/docs/{}.html", path))
    }
}

let html = Opts::new().to_html("# Hello\n\n```toml\nname = \"demo\"\n```\n");

let custom = Opts::new()
    .heading_shift(1)
    .hooks(&DocHooks)
    .to_html("See [`Widget`].");
```

## Features

- `syntax` *(enabled by default)*: enables built-in multi-language code block highlighting via `syntax`. Disable with `default-features = false` for a zero-dependency renderer with plain HTML-escaped code blocks or custom [`Hooks::highlight`] implementations.

## Documentation

API documentation is hosted on the [Fero Registry](https://fero-lang.github.io/registry/crates/markdown.html).

## License

MIT
