# i18n

Full-featured internationalization (i18n) library for Fero — combining an **ICU4X-style CLDR formatting engine** with a **Mozilla Fluent (`.ftl`) message engine**, BCP 47 locale negotiation, translation auditing, and pseudo-localization.

## Highlights

- **BCP 47 `Locale` & `LocaleNegotiator`**:
  - Canonical parsing (`zh_hans_cn-u-nu-latn` → `zh-Hans-CN-u-nu-latn`), POSIX suffix cleanup, and Unicode `-u-` extensions.
  - UTS #35 Likely Subtags (`zh-TW` → `zh-Hant-TW`, `zh-CN` → `zh-Hans-CN`, `en-Latn-US` → `en`).
  - Writing direction (`TextDirection::Ltr | Rtl`), HTTP `Accept-Language` quality-factor parsing, cross-platform native OS locale detection (`Locale::system_all()` / `Locale::system()` via macOS CoreFoundation, Windows Win32, Linux/Unix `LANGUAGE`/`LC_*`, and browser `navigator.languages`), distance-based matching (`en-AU` → `en-GB`, `zh-HK` → `zh-Hant-TW`), and CLDR parent fallback chains.
- **Complete CLDR `PluralRules`**:
  - Exact UTS #35 plural operands (`n, i, v, w, f, t, e`) — correctly distinguishing `1` (`One`) vs `1.0` (`Other`) in English.
  - Cardinal, ordinal (`1st`/`2nd`/`3rd`/`11th`), and range rules across global language families (English, Chinese, Japanese, French, Spanish, German, Russian, Polish, Czech, Arabic 6-form, Hebrew, etc.).
- **Locale-Aware Formatting Suite** (zero external dependencies by default):
  - `NumberFormatter`: decimal, percent, ISO 4217 currency (symbol/narrow/code/name, accounting negative `($42.50)`, per-currency fraction digits), compact (`1.5万`, `1.2K`, `1,2 Mio.`), units (`80公里/小时`), Indian 3+2 grouping (`12,34,567`), and numbering systems (`latn`, `arab`, `arabext`, `deva`, `thai`, `hanidec`).
  - `DateTimeFormatter` & `RelativeTimeFormatter`: `Full`/`Long`/`Medium`/`Short` styles, 12h/24h clocks, localized month/weekday names, natural relative words (`yesterday`, `昨天`, `后天`, `3分钟前`), and optional `chrono` integration.
  - `ListFormatter` (`Conjunction` / `Disjunction` / `Unit`), `DisplayNames` (language/region/script/currency), and `Collator` (accent/case sensitivity, locale tailoring, natural numeric sort `"file2" < "file10"`).
- **Mozilla Fluent (`.ftl`) Engine**:
  - Multi-dimensional `Select` expressions (exact + CLDR cardinal/ordinal plural + gender/case), reusable `-terms` with grammatical attributes (`-brand.gender`) and parameterized calls (`-brand(case: "genitive")`), UI message `.attributes`, multiline block dedent, built-in `NUMBER`/`CURRENCY`/`DATETIME`/`RELTIME`/`LIST`/`UNIT` + custom functions, Unicode BiDi isolation (`FSI`/`PDI`), and resilient error recovery.
- **Hybrid Embedded + External Resource Architecture**:
  - **Built-in CLDR data**: Compact static tables for ~35 major locales ship directly inside the binary (zero external files, `js-wasm32` ready), extensible at runtime via `LocaleDataProvider` / `CustomDataProvider`.
  - **Application translations**: Compile into the binary (`Catalog::add_ftl` / `Catalog::add_binary` for pre-compiled `.ftlb` binary ASTs via `FluentResource::to_bytes`), load/hot-reload from external directories (`Catalog::load_dir` / `Catalog::reload_dir` supporting `.ftl` and `.ftlb`), or **layer both** (embedded defaults overridden by external patch/mod files).
- **Engineering Quality Tools**:
  - `Catalog::audit(&base_locale)`: CI-ready linter reporting missing/extra keys, missing attributes, mismatched `$variable` placeholders, broken message/term references, and parse errors.
  - `PseudoConfig`: Accented + 35% length expansion, bracket tagging, and mirrored RTL pseudo-localization to catch hardcoded strings and UI overflow early.

## Quick Start

```fero
use i18n::prelude::*;

let mut i18n = Catalog::new(Locale::en_us());
i18n.add_ftl(
    Locale::en_us(),
    r#"
-brand = Fero Studio
welcome = Welcome to { -brand }, { $user }!
    .tooltip = Open your workspace
items = { $count ->
    [0] No items
    [one] 1 item
   *[other] { $count } items
}
"#,
);
i18n.add_ftl(
    Locale::zh_cn(),
    r#"
-brand = Fero 工作台
welcome = 欢迎来到 { -brand }，{ $user }！
    .tooltip = 打开工作区
items = { $count ->
    [0] 暂无项目
   *[other] 共 { $count } 项
}
"#,
);

i18n.set_locale_from_accept_language("zh-CN, en-US;q=0.8");
println!("{}", i18n.msg("welcome").arg("user", "Alice").format());
println!("{}", i18n.attr("welcome", "tooltip"));
println!("{}", i18n.format_currency(1234.5, "CNY"));
assert!(i18n.audit(&Locale::en_us()).is_clean());
```

## Examples

```sh
fero run --example app_i18n
fero run --example embedded_ftlb
```

## Feature Flags

| Feature | Default | Description |
| :--- | :---: | :--- |
| `chrono` | No | `From<chrono::NaiveDate / NaiveDateTime / DateTime<Tz>>` for `DateTimeParts`. |
| `serde` | No | `Serialize` / `Deserialize` implementations for `Locale`. |
| `json` | No | Import nested/flat JSON translation files via `Catalog::add_json` and `load_dir`. |
| `toml` | No | Import nested/flat TOML translation files via `Catalog::add_toml` and `load_dir`. |

## License

MIT
