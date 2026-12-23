var SEARCH_INDEX = [
["jobserver","mod","","GNU Make and Cargo compatible cross-process jobserver client and server.","jobserver/index.html"],
["init","fn","jobserver","Initializes (or replaces) the process's jobserver.","jobserver/fn.init.html"],
["limit","fn","jobserver","Global concurrency budget -j (always >= 1).","jobserver/fn.limit.html"],
["configure_command","fn","jobserver","Passes the active standard jobserver handle to a child command via CARGO_MAKEFLAGS and MAKEFLAGS.","jobserver/fn.configure_command.html"],
["Tokens","struct","jobserver","RAII guard for tokens acquired from the global jobserver. Dropping it returns all held tokens to the pool.","jobserver/struct.Tokens.html"],
["empty","method","jobserver::Tokens","Creates an empty token guard holding zero tokens.","jobserver/struct.Tokens.html#method.empty"],
["count","method","jobserver::Tokens","Returns the number of tokens currently held by this guard.","jobserver/struct.Tokens.html#method.count"],
["split_one","method","jobserver::Tokens","Splits off a single token into its own guard (for moving to a worker).","jobserver/struct.Tokens.html#method.split_one"],
["acquire_up_to","fn","jobserver","Non-blocking acquisition of up to want extra tokens from the pool.","jobserver/fn.acquire_up_to.html"],
["try_acquire","fn","jobserver","Non-blocking acquisition of a single extra token from the pool.","jobserver/fn.try_acquire.html"],
];
