# Fero Package Registry

Official package index, immutable source archive host, and multi-version documentation hub for [Fero](https://github.com/fero-lang/fero).

- **Browse crates & docs**: [https://fero-lang.github.io/registry/](https://fero-lang.github.io/registry/)
- **Allowed categories**: see [`categories.toml`](categories.toml)

## Using a Registry Crate

Add a versioned dependency to your `fero.toml`:

```toml
[dependencies]
my-crate = "0.1.0"
```

Fero resolves the version from `index/`, downloads the immutable `.zip` archive from this repository's GitHub Releases, and verifies its SHA-256 checksum before unpacking.

## Publishing a Crate

The easiest way is with the Fero CLI:

```sh
fero publish
```

`fero publish` validates your `fero.toml` (including checking `categories` against `categories.toml`), verifies your build, and opens a pull request against `fero-lang/registry`.

### What Happens When a PR Is Opened and Merged

1. **Pull Request (`pr.yml`)**: `registry-tool validate` verifies that:
   - Only the crate's index file under `index/` is modified, and no previously published versions are altered.
   - All declared `categories` exist in `categories.toml` (unknown categories are rejected).
   - The git commit `rev` builds cleanly with `fero build` and `fero doc`, and matches the metadata in `fero.toml`.
   - No local `path` dependencies are used.
2. **Merge to `main` (`publish.yml`)**: `registry-tool publish` runs incrementally for only the newly added version(s):
   - Packs a deterministic source `.zip` and computes its SHA-256 digest.
   - Publishes the archive to a GitHub Release (`<name>-<version>`) and records `archive` + `sha256` in `index/`.
   - Generates `fero doc` HTML for `docs/<name>/<version>/` only (never rebuilding untouched crates) with a dynamic version switcher (`versions.json`).
   - Rebuilds the lightweight catalog pages (`index.html`, `categories/`, `crates/`, `search-index.json`) and deploys to `gh-pages`.
