# cli

Declarative and builder-style command-line argument parser.

Part of the official [fero-crates](https://github.com/fero-crates) ecosystem for the [Fero](https://github.com/fero-lang/fero) programming language.

## Usage

Add `cli` to your `fero.toml`:

```toml
[dependencies]
cli = "0.2.0"
```

### Derive API

```fero
use cli::{Parser, Subcommand, ValueEnum};

#[derive(Parser, Debug)]
#[command(name = "tool", version = "1.0")]
/// A sample build tool.
struct Cli {
    /// Increase verbosity (-v, -vv, -vvv)
    #[arg(short, long, action = cli::ArgAction::Count, global)]
    verbose: u8,

    #[command(subcommand)]
    command: Commands,
}

#[derive(Subcommand, Debug)]
enum Commands {
    /// Build the project
    Build {
        #[arg(long, value_enum, default_value = "debug")]
        profile: Profile,
    },
}

#[derive(ValueEnum, Clone, Debug)]
enum Profile {
    Debug,
    Release,
}

fn main() {
    let cli = Cli::parse();
    println!("{:?}", cli);
}
```

### Builder API

```fero
use cli::{Arg, ArgAction, Command, ValueParser};

fn main() {
    let matches = Command::new("serve")
        .version("1.0")
        .about("Starts a local HTTP server")
        .arg(
            Arg::new("port")
                .short('p')
                .long("port")
                .default_value("8080")
                .value_parser(ValueParser::u64_range(1, 65535))
                .help("Port to bind"),
        )
        .arg(
            Arg::new("verbose")
                .short('v')
                .action(ArgAction::Count)
                .help("Increase log verbosity"),
        )
        .get_matches();

    let port: u16 = matches.get_one("port").unwrap();
    let verbose = matches.get_count("verbose");
    println!("listening on port {} (verbosity {})", port, verbose);
}
```

## Documentation

API documentation is hosted on the [Fero Registry](https://fero-lang.github.io/registry/crates/cli.html).

## License

MIT
