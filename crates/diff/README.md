# diff

Fast, zero-dependency text and slice diffing for Fero, implementing **Histogram** (Git's preferred readable diff, matching `imara-diff`) and linear-space **Myers** algorithms.

## Features

- **Histogram diff (`Algorithm::Histogram`, default)**: anchors matches on the lowest-occurrence common token (unique function headers over ubiquitous `}` or blank lines), falling back cleanly to linear-space Myers when all common tokens exceed the occurrence threshold (64).
- **Linear-space Myers diff (`Algorithm::Myers`)**: divide-and-conquer Hirschberg/Myers (`O((N + M) D)` time, `O(N + M)` space, `O(log N)` stack depth) that never OOMs on large dissimilar inputs.
- **Token interning (`InternedInput<T>`)**: maps arbitrary `Hash + Eq` tokens (lines, words, bytes, or custom types) to dense `u32` IDs without requiring `T: Clone`.
- **Hunk compaction & indentation heuristic**: strips common prefixes/suffixes and slides hunk boundaries to align cleanly on blank lines and lower-indented block boundaries.
- **Unified diff output**: `Diff::unified_diff` formats standard `git diff -U<context>` patches.
- **Zero dependencies**: pure Fero standard library only.

## Usage

Add `diff` to your `fero.toml`:

```toml
[dependencies]
diff = "0.1.1"
```

```fero
use diff::{Algorithm, Diff, DiffOp};

fn main() {
    let before = "fn main() {\n    let x = 1;\n    println!(\"{}\", x);\n}\n";
    let after = "fn main() {\n    let x = 2;\n    let y = 3;\n    println!(\"{}\", x);\n}\n";

    let d = Diff::diff_lines(before, after);
    println!("removed: {}, added: {}", d.count_removals(), d.count_additions());
    print!("{}", d.unified_diff(before, after, 3));

    for op in d.ops() {
        match op {
            DiffOp::Equal { old, new } => println!("equal {:?} == {:?}", old, new),
            DiffOp::Delete { old, .. } => println!("delete {:?}", old),
            DiffOp::Insert { new, .. } => println!("insert {:?}", new),
            DiffOp::Replace { old, new } => println!("replace {:?} -> {:?}", old, new),
        }
    }
}
```

### Diffing Arbitrary Slices or Token Streams

```fero
use diff::{Algorithm, Diff, InternedInput};

let a = [1, 2, 3, 4];
let b = [1, 2, 99, 4, 5];
let d = Diff::diff_slices(Algorithm::Myers, &a, &b);
assert_eq!(d.count_removals(), 1);
assert_eq!(d.count_additions(), 2);

let input = InternedInput::new(
    "the quick brown fox".split_whitespace(),
    "the fast brown dog".split_whitespace(),
);
let word_diff = Diff::compute(Algorithm::Histogram, &input);
assert_eq!(word_diff.hunks().len(), 2);
```

## Documentation

API documentation is hosted on the [Fero Registry](https://fero-lang.github.io/registry/crates/diff.html).

## License

MIT
