# audio

Cross-platform, pure-Fero real-time audio playback, multi-bus mixing, spatial sound, procedural synthesis, and audio codecs (**WAV**, **QOA**, **FLAC**, **MP3**) designed for games and interactive apps — with zero third-party C dependencies.

## Features

- **Buffered SFX (`SoundData`) + Streaming BGM (`SoundStream`)**:
  - `SoundData` keeps short SFX decoded in `Arc<Vec<f32>>` for zero-latency polyphonic triggering.
  - `SoundStream` decodes long WAV / QOA / FLAC / MP3 tracks incrementally frame-by-frame from disk (`from_file`), container byte ranges (`from_file_range`), arbitrary `Read + Seek + Send` streams (`from_reader`), live gapless ring-buffer PCM channels (`pcm_channel`), or compressed bytes (~a few KB of RAM), with seamless looping, resampling, panning, and fading.
  - Fire-and-forget SFX (`engine.play(&sfx)`) and handle-controlled music (`PlayOptions`: volume, pitch/speed, equal-power stereo pan, seamless looping & `loop_region`, click-free fade-in/fade-out, pause/resume).
  - **Multi-bus mixing** (`BusId::Master`, `BusId::Music`, `BusId::Sfx`, `BusId::Voice`, `BusId::Custom(u8)`) with per-bus volume, mute, pause, and stop.
  - **Automatic cubic Hermite resampling** (play 22.05 / 44.1 / 48 kHz assets seamlessly at any pitch) and a transparent master soft-clipping limiter.
  - **2D / 3D spatial sound** (`SpatialParams`) for distance rolloff and stereo positioning.
- **Native OS audio backends**:
  - **macOS**: CoreAudio `AudioQueue` (`AudioToolbox.framework`), low-latency triple-buffered `f32` stereo.
  - **Windows**: Dynamic `winmm.dll` (`waveOut`), triple-buffered background audio thread.
  - **Linux**: Dynamic PulseAudio / PipeWire (`libpulse-simple.so.0`) with automatic ALSA (`libasound.so.2`) fallback.
  - **Web (`js-wasm32`)**: Web Audio API bridge.
  - **Headless**: Deterministic offline mixing (`AudioEngine::new_headless`) for CI and automated tests.
- **Pure-Fero audio codecs** (auto-detected via `SoundData::from_bytes` / `from_file`):
  - **WAV** (`wav`): PCM 8/16/24/32-bit & IEEE Float32 decoder + encoder.
  - **QOA** (`qoa`): Quite OK Audio (~5× compression) decoder + encoder.
  - **FLAC** (`flac`): Lossless RFC 9639 decoder (`CONSTANT`, `VERBATIM`, `FIXED`, `LPC`, Rice/Rice2, stereo decorrelation) + encoder.
  - **MP3** (`mp3`): Pure-Fero MPEG-1/2/2.5 Layer III decoder & streaming reader (ID3v2 skipping, bit reservoir, Huffman, MS/IS stereo, IMDCT, 32-band polyphase synthesis filterbank).
- **Audio DSP & Analysis (`audio::dsp`)**: 2nd-order `BiquadFilter` (`LowPass`, `HighPass`, `BandPass`, `PeakEq`, `LowShelf`, `HighShelf`), chainable `DspChain` (gain, fade-in/out, Peak/RMS normalization, reverse), `measure_loudness` (Peak/RMS/dBFS), and 256-point FFT `compute_spectrum_bars`.
- **Procedural synthesizer (`audio::synth`)**: Sine, square, sawtooth, triangle, white noise, ADSR envelopes, chords, and ready-to-use retro game SFX presets (`sfx_coin`, `sfx_jump`, `sfx_laser`, `sfx_explosion`, `sfx_click`).

## Quick Start

```fero
use audio::{AudioEngine, BusId, PlayOptions, SoundData, SoundStream};

let engine = AudioEngine::new().unwrap();
// Stream long BGM incrementally from disk (~a few KB RAM)
let bgm = SoundStream::from_file("assets/theme.flac").unwrap();
// Keep short SFX in memory for instant polyphonic triggering
let jump = SoundData::from_file("assets/jump.wav").unwrap();

let bgm_id = engine.play_stream_with(
    bgm,
    PlayOptions::music().with_volume(0.6).with_fade_in(1.5),
);

engine.play_with(&jump, PlayOptions::sfx().with_pitch(1.05).with_pan(-0.2));
engine.set_listener_2d([0.0, 0.0]);
engine.fade_out(bgm_id, 1.0);
```

## Example

Run the procedural arcade audio & spatial panning showcase:

```sh
fero run --example arcade_sfx
```

## Feature Flags

All codecs, the synthesizer, and native OS playback are enabled by default:

```toml
default = ["wav", "qoa", "flac", "mp3", "synth", "playback"]
```

Disable unused features with `default-features = false` (for example `features = ["wav", "playback"]`), or disable all features for pure offline `Mixer` usage.

## License

MIT
