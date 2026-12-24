# tmpl

Type-safe compile-time template engine for [Fero](https://github.com/fero-lang/fero) with automatic HTML escaping and incremental file dependency tracking.

Part of the official [fero-crates](https://github.com/fero-crates) ecosystem.

## Features

- **Compile-time code generation**: `#[derive(Template)]` parses templates at compile time and generates direct `String` writes with zero runtime template parsing overhead.
- **Inline or external files**: `#[template(source = r#"..."#)]` or `#[template(path = "templates/page.html")]` (automatically tracked via `std::macros::read_file` so editing a template file triggers incremental rebuilds).
- **Automatic HTML escaping**: `{{ expr }}` escapes `&`, `<`, `>`, `"`, `'` by default in HTML mode; opt out per expression with `{{ expr | safe }}` or per template with `escape = "none"`.
- **Control flow**: `{% if ... %}`, `{% else if ... %}` / `{% elif ... %}`, `{% else %}`, `{% endif %}`, `{% for ... in ... %}...{% endfor %}`, `{% match ... %}{% when ... %}{% endmatch %}`, `{% let ... %}`, `{% raw %}...{% endraw %}`, `{# comments #}`, and whitespace trimming (`{{-`, `-}}`, `{%-`, `-%}`).
- **Built-in filters**: `safe`, `escape` (`e`), `upper`, `lower`, `trim`, `json`.

## Usage

Add `tmpl` to your `fero.toml`:

```toml
[dependencies]
tmpl = "0.2.4"
```

```fero
use tmpl::Template;

#[derive(Template)]
#[template(source = r#"<h1>Hello, {{ name }}!</h1>
{% if items.len() > 0 %}<ul>{% for it in items.iter() %}<li>{{ it }}</li>{% endfor %}</ul>{% endif %}"#)]
struct Page<'a> {
    name: &'a str,
    items: &'a [&'a str],
}

fn main() {
    let p = Page { name: "Fero", items: &["fast", "safe"] };
    println!("{}", p.render());
}
```

## Documentation

API documentation is hosted on the [Fero Registry](https://fero-lang.github.io/registry/crates/tmpl.html).

## License

MIT
