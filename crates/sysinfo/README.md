# sysinfo

Cross-platform hardware and operating system information (CPU model, core counts, L2/L3 caches, memory, OS version, build, architecture, and hostname) with zero external dependencies.

Part of the official [fero-crates](https://github.com/fero-crates) ecosystem for the [Fero](https://github.com/fero-lang/fero) programming language.

## Platform Sources

All queries use native platform APIs or kernel filesystems directly without spawning external subprocesses:

- **Windows**: Win32 `GlobalMemoryStatusEx`, `GetLogicalProcessorInformationEx`, `GetComputerNameExW` (`kernel32`), and Registry queries via `RegOpenKeyExW` / `RegQueryValueExW` (`advapi32`).
- **Linux**: `/proc/cpuinfo`, `/sys/devices/system/cpu/` (frequency, topology, and cache hierarchy), `/proc/meminfo`, `/etc/os-release`, `/proc/sys/kernel/osrelease`, and `/proc/sys/kernel/hostname`.
- **macOS**: `sysctlbyname` (`machdep.cpu.brand_string`, `hw.*`, `kern.*`) and `host_statistics64` for available memory.
- **Other targets**: Clean defaults populated from compile-time target constants and available parallelism.

## Usage

Add `sysinfo` to your `fero.toml`:

```toml
[dependencies]
sysinfo = "0.2.0"
```

```fero
use sysinfo::SystemInfo;

fn main() {
    let info = SystemInfo::detect();
    println!("CPU: {} ({} physical / {} logical cores)", info.cpu.model, info.cpu.physical_cores, info.cpu.logical_cores);
    println!("Memory: {} / {} bytes available", info.memory.available_bytes, info.memory.total_bytes);
    println!("OS: {} {} (build {}) on {}", info.os.name, info.os.version, info.os.build, info.os.hostname);
}
```

## Documentation

API documentation is hosted on the [Fero Registry](https://fero-lang.github.io/registry/crates/sysinfo.html).

## License

MIT
