# particles

Pooled 2D pixel particle emitters, persistent ground decals, and FIFO smooth-fade `CorpsePool` with bounded memory usage for Fero games.

## Quick Start

```fero
use particles::{CorpsePool, Particle, ParticlePool};

fn main() {
    let mut fx = ParticlePool::new(512);
    fx.spawn(Particle::new(1, 10.0, 10.0, 0.5, 1.0, 0xfbbf24).with_secondary(6.0, -3.0));
    fx.step_with(0.1, |p, dt| {
        p.x += p.x2 * dt;
        p.y += p.y2 * dt;
    });
    assert_eq!(fx.len(), 1);

    let mut corpses = CorpsePool::new(600, 12.0).with_hard_cap(900);
    corpses.push(3, 5.0, 6.0, 0.0);
    corpses.step(1.0);
    assert_eq!(corpses.len(), 1);
}
```

## API Overview

- **`Particle`**: Compact copyable particle descriptor with primary position `(x, y)`, secondary endpoint or velocity `(x2, y2)`, lifetime tracking (`age`, `life`, `progress()`), scale, packed `0xRRGGBB` color, and deterministic `seed`.
- **`ParticlePool`**: Capacity-bounded pool supporting deterministic auto-seeding on `spawn`, aging/expiration via `step(dt)`, integrated per-frame updates via `step_with(dt, update)`, direct mutable slice access (`items_mut`), and `clear()`.
- **`Corpse` & `CorpsePool`**: Static ground decal/corpse pool with smooth final-second fade (`alpha()`), soft-cap FIFO fade-out acceleration to `0.4s` in amortized O(1) per push, configurable `hard_cap` burst eviction, and `clear()`.

## Running Tests, Benchmarks, and Examples

```sh
fero test
fero bench
fero run --example emitter_and_corpses
fero doc --no-deps
```

## License

MIT
