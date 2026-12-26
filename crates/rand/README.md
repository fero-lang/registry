# rand

Cryptographic and fast random number generators, distributions, and shuffling.

Part of the official [fero-crates](https://github.com/fero-crates) ecosystem for the [Fero](https://github.com/fero-lang/fero) programming language.

## Usage

Add `rand` to your `fero.toml`:

```toml
[dependencies]
rand = "0.1.5"
```

```fero
use rand::prelude::*;

fn main() {
    let mut rng = rand::rng();
    let die = rng.random_range(1..=6);
    let coin = rng.random_bool(0.5);
    println!("die = {}, coin = {}", die, coin);

    // Reproducible seeded generator and shuffling.
    let mut seeded = StdRng::seed_from_u64(42);
    let mut cards = vec!["A", "K", "Q", "J"];
    cards.shuffle(&mut seeded);
    println!("shuffled = {:?}, pick = {:?}", cards, cards.choose(&mut seeded));
}
```

## Documentation

API documentation is hosted on the [Fero Registry](https://fero-lang.github.io/registry/crates/rand.html).

## License

MIT
