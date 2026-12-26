# sprite_anim

Open 2D sprite animation state machine with semantic event frames, anchor sockets, and paper-doll palette swapping for Fero games.

Part of the official [fero-crates](https://github.com/fero-crates) ecosystem for the [Fero](https://github.com/fero-lang/fero) programming language.

- `AnimClip` and `FrameDef`: ordered sprite frames with validated positive durations, looping or one-shot playback, and semantic frame events.
- `AnimPlayer`: stateful clip playback cursor with speed scaling, `play`/`restart` transitions, and safe frame-entry event dispatch.
- `Socket`: named sprite-local anchor offsets for weapons, muzzles, hats, or particle emitters.
- `PaletteRamp`: 4-shade RGBA8 in-place palette swapping for paper-doll recoloring.

## Usage

Add `sprite_anim` to your `fero.toml`:

```toml
[dependencies]
sprite_anim = "0.2"
```

```fero
use sprite_anim::{AnimClip, AnimPlayer, FrameDef, Socket};

let clip = AnimClip::new("attack", false)
    .with_frame(FrameDef::new(0, 0.1).with_event("windup"))
    .with_frame(FrameDef::new(1, 0.1).with_event("hit"))
    .with_socket(Socket::new("muzzle", 0.5, 0.0));

let mut player = AnimPlayer::new(0);
let mut events = Vec::new();
player.advance(&clip, 0.12, |ev| events.push(ev.to_string()));
assert_eq!(player.frame(), 1);
assert_eq!(player.sprite(&clip), Some(1));
assert_eq!(events, vec!["windup", "hit"]);
```

Run the example:

```sh
fero run --example character_fsm
```

## Documentation

API documentation is hosted on the [Fero Registry](https://fero-lang.github.io/registry/crates/sprite_anim.html).

## License

MIT
