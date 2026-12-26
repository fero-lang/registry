# db

Pure-Fero asynchronous SQL database client, connection pool, query builder, schema migrator, and wire-protocol drivers for **PostgreSQL** and **MySQL**.

- **Zero C FFI**: 100% pure-Fero async TCP & TLS wire protocols.
- **Strict feature isolation (`default = []`)**: enable only the drivers and type integrations you need.
- **PostgreSQL (`postgres`)**: Wire Protocol v3, `SCRAM-SHA-256`, `MD5`, cleartext auth, TLS (`disable`, `prefer`, `require`, `verify-ca`, `verify-full`), Simple & Extended Query with per-connection prepared statement cache.
- **MySQL (`mysql`)**: Protocol 4.1 / 8.x, `mysql_native_password`, `caching_sha2_password` (TLS & RSA-OAEP-SHA1 full auth), TLS, `COM_QUERY` & binary prepared statements (`COM_STMT_PREPARE` / `COM_STMT_EXECUTE`) with statement cache.
- **Cross-DB Placeholder Handling (`?` vs `$1, $2`)**:
  - Concrete pools (`PgPool`, `MySqlPool`) pass native SQL untouched by default (so PG JSONB `?` operators and `$1 ... $1` reuse work natively), or opt in with `.rebind()`.
  - `AnyPool` / `AnyTransaction` automatically rewrite `?` ↔ `$1, $2` using a lexical SQL scanner (skipping string literals, `$tag$...$tag$` dollar quotes, quoted identifiers, and SQL comments; `??` emits a literal `?`; `$1 ... $1` expands bound args for MySQL).
  - `QueryBuilder` dynamically emits `$1, $2` or `?, ?` for the target dialect.
- **Compile-time `#[derive(db::FromRow)]`**: supports `#[db(rename = "...")]`, `#[db(default)]`, `#[db(skip)]`, `#[db(flatten)]`, and `#[db(json)]`.

## Installation

Add `db` to your `fero.toml` and enable the features you need (no driver is enabled by default):

```toml
[dependencies]
db = { version = "0.1.0", features = ["postgres"] }
# Or enable both backends + chrono/json type adapters:
# db = { version = "0.1.0", features = ["postgres", "mysql", "chrono", "json"] }
```

### Feature Flags

| Feature | Description |
| --- | --- |
| `postgres` | Pure-Fero async PostgreSQL Wire Protocol v3 driver (`PgPool`, `PgConnection`, `PgTransaction`) |
| `mysql` | Pure-Fero async MySQL 4.1+/8.x driver (`MySqlPool`, `MySqlConnection`, `MySqlTransaction`) |
| `chrono` | `IntoValue` / `FromValue` for `chrono::NaiveDate`, `NaiveTime`, `NaiveDateTime`, `DateTime<Utc>` |
| `json` | `db::Json<T>` wrapper, `json::Value` bindings, and `#[db(json)]` derive support |

## Quick Start

```fero
use db::prelude::*;

#[derive(Debug, db::FromRow)]
struct User {
    id: i64,
    name: String,
    #[db(default)]
    email: String,
}

async fn run_queries() -> db::Result<()> {
    let pool = PgPool::connect("postgres://postgres:secret@127.0.0.1:5432/app").await?;

    // Transactions roll back automatically if dropped before commit
    let mut tx = pool.begin().await?;
    db::query("INSERT INTO users (name, email) VALUES ($1, $2)")
        .bind("alice")
        .bind("alice@example.com")
        .execute(&mut tx)
        .await?;
    tx.commit().await?;

    // Typed row decoding via #[derive(db::FromRow)]
    let users: Vec<User> = db::query_as("SELECT id, name, email FROM users WHERE name = $1")
        .bind("alice")
        .fetch_all(&pool)
        .await?;

    // Dynamic dialect-aware QueryBuilder
    let mut qb = QueryBuilder::new("SELECT id, name, email FROM users WHERE id IN (");
    {
        let mut sep = qb.separated(", ");
        for u in users.iter() {
            sep.push_bind(u.id);
        }
    }
    qb.push(")");
    let matched: Vec<User> = qb.fetch_all_as(&pool).await?;
    println!("matched {} row(s)", matched.len());
    Ok(())
}
```

### Cross-Database `AnyPool`

```fero
use db::prelude::*;

async fn count_users(database_url: &str) -> db::Result<i64> {
    let pool = AnyPool::connect(database_url).await?;
    // Works against both postgres:// and mysql:// via lexical placeholder rebinding
    db::query_scalar("SELECT COUNT(*) FROM users WHERE active = ?")
        .bind(true)
        .fetch_one(&pool)
        .await
}
```

## License

MIT
