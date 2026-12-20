var SEARCH_INDEX = [
["markdown","mod","","Markdown to HTML for documentation (CommonMark blocks and inlines, tables, strikethrough, intra-doc links, and multi-language syntax highlighting powered by ...","markdown/index.html"],
["Hooks","trait","markdown","Optional customization hooks for Markdown rendering.","markdown/trait.Hooks.html"],
["link","method","markdown::Hooks","Resolves a bracketed intra-doc path (such as Vec or Vec::new) into a target URL. Returning None leaves the original text untouched.","markdown/trait.Hooks.html#method.link"],
["highlight","method","markdown::Hooks","Highlights a fenced code block for lang into HTML markup. Returning None falls back to the built-in syntax highlighter (or HTML-escaped plain text for unknow...","markdown/trait.Hooks.html#method.highlight"],
["Opts","struct","markdown","Zero-allocation options builder for rendering Markdown to HTML.","markdown/struct.Opts.html"],
["new","method","markdown::Opts","Creates default Markdown rendering options (no hooks, no heading shift, built-in syntax code highlighting).","markdown/struct.Opts.html#method.new"],
["hooks","method","markdown::Opts","Attaches custom rendering Hooks (intra-doc link resolution and/or custom code-block highlighting).","markdown/struct.Opts.html#method.hooks"],
["heading_shift","method","markdown::Opts","Shifts heading levels down by levels (# becomes \u003ch{1 + levels}>, clamped at \u003ch6>).","markdown/struct.Opts.html#method.heading_shift"],
["to_html","method","markdown::Opts","Renders Markdown src to HTML using these options.","markdown/struct.Opts.html#method.to_html"],
["summary","method","markdown::Opts","Renders the first paragraph of src as inline HTML (a summary line).","markdown/struct.Opts.html#method.summary"],
["CodeBlock","struct","markdown","A code block of the documentation: its info string (language and attributes), its lines as written (hidden ones too) and the line it starts on (0-based, in t...","markdown/struct.CodeBlock.html"],
["code_blocks","fn","markdown","The code blocks of src (fenced and indented), in order.","markdown/fn.code_blocks.html"],
];
