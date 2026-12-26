# utility-ai

Utility AI scoring curves, concurrent job reservation locks, L0 hazard reflex helpers, and explainable decision traces for Fero colony sims and autonomous agents.

Part of the official [fero-crates](https://github.com/fero-crates) ecosystem for the [Fero](https://github.com/fero-lang/fero) programming language.

- `ResponseCurve`: normalized `0.0..=1.0` utility curves (`Linear`, `InverseLinear`, `Quadratic`, `InverseQuadratic`, `Logistic`) with `NaN`-safe evaluation.
- `Scorer` & `DecisionTrace`: zero-overhead best-candidate selection or ranked trace recording, automatically rejecting non-finite and non-positive scores.
- `ReservationTable`: O(1) concurrent task claim table (`claim`, `owner`, `is_claimed_by_other`, `release_target`, `release_agent`).
- `Hazard`: L0 emergency circular danger zone check and unit escape direction.

## Usage

Add `utility-ai` to your `fero.toml`:

```toml
[dependencies]
utility-ai = "0.1"
```

```fero
use utility_ai::{Hazard, ReservationTable, ResponseCurve, Scorer};

let hunger_urgency = ResponseCurve::InverseLinear.eval(0.15);
let mut scorer = Scorer::new();
scorer.offer("eat", hunger_urgency * 400.0);
scorer.offer("mine", 120.0);
assert_eq!(scorer.best().map(|(k, _)| *k), Some("eat"));

let mut locks = ReservationTable::new();
assert!(locks.claim(1, 100));
assert!(!locks.claim(2, 100));

let h = Hazard::new(10.0, 10.0, 1.5);
assert!(h.threatens(10.5, 10.0));
```

Run the example:

```sh
fero run --example colony_tick
```

## Documentation

API documentation is hosted on the [Fero Registry](https://fero-lang.github.io/registry/crates/utility-ai.html).

## License

MIT
