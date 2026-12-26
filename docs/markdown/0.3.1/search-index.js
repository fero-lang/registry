var SEARCH_INDEX = [
["markdown","mod","","CommonMark-inspired Markdown to HTML renderer with tables, intra-doc links, and optional multi-language syntax highlighting.","markdown/index.html"],
["Hooks","trait","markdown","Optional customization hooks for Markdown rendering.","markdown/trait.Hooks.html"],
["link","method","markdown::Hooks","Resolves a bracketed intra-doc path (such as Vec or Vec::new) into a target URL. Returning None leaves the original text untouched.","markdown/trait.Hooks.html#method.link"],
["highlight","method","markdown::Hooks","Highlights a fenced code block for lang into HTML markup. Returning None falls back to the built-in syntax highlighter (when enabled) or HTML-escaped plain t...","markdown/trait.Hooks.html#method.highlight"],
["Opts","struct","markdown","Zero-allocation options builder for rendering Markdown to HTML.","markdown/struct.Opts.html"],
["new","method","markdown::Opts","Creates default Markdown rendering options (no hooks, no heading shift, built-in syntax code highlighting when enabled).","markdown/struct.Opts.html#method.new"],
["hooks","method","markdown::Opts","Attaches custom rendering Hooks (intra-doc link resolution and/or custom code-block highlighting).","markdown/struct.Opts.html#method.hooks"],
["heading_shift","method","markdown::Opts","Shifts heading levels down by levels (# becomes \u003ch{1 + levels}>, clamped at \u003ch6>).","markdown/struct.Opts.html#method.heading_shift"],
["to_html","method","markdown::Opts","Renders Markdown src to HTML using these options.","markdown/struct.Opts.html#method.to_html"],
["summary","method","markdown::Opts","Renders the first paragraph of src as inline HTML (a summary line).","markdown/struct.Opts.html#method.summary"],
["CodeBlock","struct","markdown","A code block extracted from Markdown source: its info string (language and attributes), its lines as written (including hidden lines), and the 0-based line n...","markdown/struct.CodeBlock.html"],
["extract","method","markdown::CodeBlock","Extracts all fenced and indented code blocks from Markdown src, in order of appearance.","markdown/struct.CodeBlock.html#method.extract"],
];
