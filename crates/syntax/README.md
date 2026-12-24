# syntax

Pure-Fero, zero-C, zero-WASM, linear-time declarative state-machine syntax highlighting, language injection, lexical bracket matching, and symbol outline extraction.

Designed for editors (such as Obelus), `fero doc`, and CLI tools. Supports **both** runtime dynamic TOML grammar loading and compile-time `#[derive(Syntax)]` pre-parsed static embedding with zero startup cost (lazy per-language regex compilation on first highlight).

## Features

- **Unified Semantic `HighlightKind`**: 30 semantic scopes matching Obelus's `SyntaxKind` (`Plain`, `Comment`, `DocComment`, `String`, `Escape`, `Number`, `Keyword`, `KeywordControl`, `Type`, `Function`, `Method`, `Variable`, `Parameter`, `Property`, `Constant`, `Macro`, `Attribute`, `Operator`, `Punctuation`, `Bracket`, `Tag`, `Label`, `Namespace`, `Heading`, `Emphasis`, `Strong`, `Link`, `Code`, `DiffAdd`, `DiffDelete`), with `from_scope`, `as_str`, `is_comment_or_string`, and `is_name`.
- **Declarative TOML Grammars**: Sublime-Syntax-inspired state machines backed strictly by linear-time `regex::Regex` patterns, supporting per-capture-group scopes, `push`/`set`/`pop` state transitions, dynamic delimiter matching (`capture_end` for raw strings `r##"..."##` and heredocs `<<EOF`), static & dynamic language injection (`embed` / `embed_capture` + `embed_end`), and lexical symbol extraction (`symbol`).
- **Dual-Mode Loading**:
  - **Compile-time `#[derive(Syntax)]`**: validates TOML, contexts, scopes, symbol kinds, and regexes at compile time and embeds `&'static GrammarSpec` with zero runtime TOML parsing.
  - **Runtime dynamic loading**: `Grammar::from_toml`, `Grammar::from_file`, `SyntaxSet::add_grammar`, and `SyntaxSet::load_dir` (adds new languages or overrides built-ins by `id` / `extensions`).
- **22 Built-in Languages**: `fero`, `rust`, `toml`, `json`, `python`, `javascript`, `typescript`, `go`, `c`, `cpp`, `bash`, `css`, `html` (with CSS/JS injection), `yaml`, `java`, `csharp`, `ruby`, `php`, `swift`, `sql`, `markdown` (with fenced code block injection), and `diff`.
- **Incremental Highlighting & Editor Helpers**: `DocumentHighlight` stops re-highlighting as soon as `new_state == cached_state`, plus `Token::is_name_at`, `DocumentHighlight::is_name_at`, `DocumentHighlight::match_bracket`, `DocumentHighlight::brackets_around`, `outline`, and a per-line length cap guard for minified files.

## Quick Start

Add `syntax` to your `fero.toml`:

```toml
[dependencies]
syntax = "0.3"
```

### Highlighting & Language Injection

```fero
use syntax::{HighlightKind, LineState, SyntaxSet};

let set = SyntaxSet::builtin();
let md = set.find_by_extension("md").unwrap();
let hl = set.highlighter(md);

let (_, st) = hl.highlight_line(&LineState::root(), "```fero");
let (tokens, st) = hl.highlight_line(&st, "pub fn main() { let x = 42; }");
assert_eq!(tokens[0].kind, HighlightKind::Keyword);
let (_, st) = hl.highlight_line(&st, "```");
assert!(st.is_root());
```

### Compile-Time Embedded Grammar (`#[derive(Syntax)]`)

```fero
use syntax::{Highlighter, LineState, Syntax};

#[derive(Syntax)]
#[syntax(path = "grammars/mylang.toml")]
struct MyLang;

let grammar = MyLang::grammar(); // Zero runtime TOML parsing; regexes compile lazily
let hl = Highlighter::new(&grammar);
let (tokens, _) = hl.highlight_line(&LineState::root(), "fn hello() {}");
```

### Incremental Document Cache & Bracket Matching

```fero
use syntax::{DocumentHighlight, SyntaxSet};

let set = SyntaxSet::builtin();
let fero = set.find_by_name("fero").unwrap();
let hl = set.highlighter(fero);

let mut lines = vec![
    "fn demo() {",
    "    let s = \"}\"; // skipped inside string",
    "    call(1, 2);",
    "}",
];
let mut doc = DocumentHighlight::new(&hl, lines.as_slice());

assert_eq!(doc.match_bracket(lines.as_slice(), 0, 10), Some((3, 0)));
assert_eq!(doc.brackets_around(lines.as_slice(), 2, 10), Some(((2, 8), (2, 13))));

lines[2] = "    call(1, 2, 3);";
let rehighlighted = doc.update_line(&hl, lines.as_slice(), 2);
assert_eq!(rehighlighted, 1);
```

## License

MIT — see [LICENSE](LICENSE).
