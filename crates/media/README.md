# media

Pure-Fero multimedia framework for container probing, demuxing, muxing, transcoding, pixel/audio/GPU conversion, hardware-accelerated H.264/HEVC/AAC codecs, subtitles, HLS packaging, and constant-memory streaming video playback — with zero third-party C dependencies.

Modeled after FFmpeg's modular architecture:

## Features

- **Core Root Types (`media`)**:
  - `MediaInfo::probe_file` / `probe_bytes` (`ffprobe`), `MediaReader`, `MediaWriter`, `MediaPlayer` (constant-memory streaming lookahead & GOP-aware seek), `RemuxOptions` (lossless `-c copy`), `VideoFrame`, `AudioFrame`, `Packet`, `Rational`.
- **Containers (`media::format` — `libavformat` equivalent)**:
  - **MP4 / MOV (`mp4`)**: ISO-BMFF probing, streaming demuxing, muxing, random-access keyframe seeking, metadata/cover art (`udta/meta/ilst`, `covr`), and lossless remux/trim preserving `avcC`/`hvcC`/`esds` extradata.
  - **Matroska / WebM (`mkv`)**: EBML `.mkv` / `.webm` demuxer & muxer (lacing, Tags, Chapters, embedded subtitles, MP4 ↔ MKV `CodecPrivate` normalization).
  - **MPEG-TS (`mpegts`)**: ISO/IEC 13818-1 `.ts` demuxer & muxer (PAT/PMT + MPEG-2 CRC-32, 90 kHz PES PTS/DTS, H.264/HEVC Annex-B SPS parsing, AAC ADTS, MP3).
  - **FLV (`flv`)**: Flash Video `.flv` demuxer & muxer (H.264 AVC, AAC, MP3, AMF0 `onMetaData`).
  - **Ogg (`ogg`)**: RFC 3533 `OggS` page-framed demuxer & muxer with Ogg CRC-32, Opus, Ogg FLAC, and VorbisComment tags.
  - **AVI (`avi`)**, **YUV4MPEG2 (`y4m`)**, **Animated GIF (`gif`)**, **WAV (`wav`)**, and **MP3 (`mp3`)** (with ID3v2/ID3v1 tags & `APIC` cover art).
- **Codecs (`media::codec` — `libavcodec` equivalent)**:
  - Send/receive `VideoDecoder` / `VideoEncoder` and `AudioDecoder` / `AudioEncoder` traits with `CodecBackend` (`Auto`, `Software`, `Hardware`).
  - **Native OS Hardware Codecs (`hwcodec`, zero third-party C deps)**:
    - **Windows**: Media Foundation (`mfplat.dll` / `ole32.dll`) — **H.264 & HEVC** decode (`NV12`), **H.264** encode, **AAC** decode/encode.
    - **macOS**: `VideoToolbox.framework` (**H.264 & HEVC** decode + encode) and `AudioToolbox.framework` (**AAC** decode + encode).
    - **Linux**: Dynamic VA-API (`libva.so.2` / `libva-drm.so.2`) capability probing (`HardwareCapabilities::probe`).
  - **Pure-Fero Software Codecs**: **MJPEG** (`mjpeg`), lossless **PNG** & **QOI** (`lossless`), **GIF**, **Raw Video**, **MP3** (`mp3`, bridged from `audio::codec::mp3`), **FLAC** & **QOA** (`audio-codecs`), and linear **PCM**.
- **Video & Audio Processing (`media::swscale`, `media::swresample`, `media::filter`, `media::audio_filter`)**:
  - `VideoFrame::convert_format`, `.scale`, `.crop`, `.pad`, `.flip`, `.rotate`, `.burn_subtitles` (accurate BT.601/BT.709 `YUV420P/422P/444P/NV12 ↔ RGB24/RGBA8/BGRA8/Gray8`).
  - `AudioFrame::resample`, `.measure_loudness`, `.spectrum_bars`.
  - Chainable `filter::FilterGraph`, `.cube` 3D LUT color grading (`filter::Lut3D`), and multi-clip `filter::concat_videos`.
  - Chainable `audio_filter::AudioFilterGraph` (feature `audio-dsp`, backed by `audio::dsp`).
- **GPU Compute (`media::gpu_accel`, feature `gpu-accel`)**:
  - Standalone `.wgsl` compute shaders: `nv12_to_rgba`, `yuv420p_to_rgba`, `color_adjust`, `scale_bilinear`, `gaussian_blur`, `unsharp_mask`, trilinear `lut3d`, single-submission `process_chained`, and **zero-readback** VRAM `render_to_texture`.
- **Subtitles (`media::subtitle`), Transcoding (`media::transcode`), & HLS (`media::hls`)**:
  - **SRT / WebVTT / ASS** parse, export, time-shift, MKV embedded extraction, and bitmap hardsub burn-in (`SubtitleTrack::burn_onto`).
  - `TranscodeOptions::run` / `.run_with_progress`, `SpriteSheet::generate`, `SceneCut::detect`, `transcode::extract_thumbnail`, `transcode::transcode_to_gif`, `image::Image` interop.
  - RFC 8216 Master/Media `.m3u8` parser/serializer and `HlsPackage::segment`.

## Quick Start

```fero
use media::{ContainerFormat, MediaInfo, MediaReader, RemuxOptions};
use media::transcode::TranscodeOptions;

// 1. Probe container metadata (similar to `ffprobe`)
let info = MediaInfo::probe_file("movie.mp4").unwrap();
println!("{} ({:.1}s, {} streams)", info.format, info.duration_secs, info.streams.len());

// 2. Decode video frames and resize with owning-type methods
let mut reader = MediaReader::open_file("movie.mp4").unwrap();
if let Some(frame) = reader.next_video_frame().unwrap() {
    let thumb = frame.scale(320, 180, media::swscale::ScaleFilter::Bilinear).unwrap();
    println!("Decoded first frame: {}x{}", thumb.width, thumb.height);
}

// 3. Lossless remux MP4 -> MKV (`-c copy`) or transcode a 3-second GIF preview
let mp4_bytes = std::fs::read("movie.mp4").unwrap();
let mkv_bytes = RemuxOptions::new(ContainerFormat::Mkv).remux_bytes(mp4_bytes.clone()).unwrap();
std::fs::write("movie.mkv", mkv_bytes).unwrap();

let mut opts = TranscodeOptions::new(ContainerFormat::Gif);
opts.duration_secs = Some(3.0);
let gif_bytes = opts.run(mp4_bytes).unwrap();
std::fs::write("preview.gif", gif_bytes).unwrap();
```

## Interactive Video Player Example (`imui`)

Run the local media player built with `imui`, `canvas`, `gpu`, `window`, and `audio` — supports CLI path arguments, native `window::FileDialog` (**Browse File...**), **Drag & Drop** (media + `.srt`/`.vtt`/`.ass` subtitles), gapless ring-buffer audio (`audio::SoundStream::pcm_channel`), live FFT spectrum, and zero-readback GPU compute color grading & 3D LUTs:

```sh
fero run --example player --all-features -- path/to/movie.mp4
```

Or launch without arguments and drop or browse any local `.mp4`, `.mkv`, `.webm`, `.ts`, `.flv`, `.mov`, `.avi`, `.gif`, `.y4m`, `.mp3`, `.wav`, or `.ogg` file:

```sh
fero run --example player --all-features
```

## Feature Flags

The default feature set has **zero external crate dependencies**:

```toml
default = ["mp4", "mkv", "wav", "gif", "hwcodec"]
```

Enable additional bundles or individual features as needed:

```toml
# Everything (all containers, software codecs, audio DSP, GPU compute shaders, interop)
media = { version = "0.1", features = ["full"] }

# Or pick only what you need
media = { version = "0.1", features = ["gpu-accel", "mp3", "mpegts"] }
```

## License

MIT
