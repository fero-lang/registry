var SEARCH_INDEX = [
["jobserver","mod","","GNU Make and Cargo compatible cross-process jobserver client and server.","jobserver/index.html"],
["Jobserver","struct","jobserver","Process-wide GNU Make / Cargo compatible jobserver interface.","jobserver/struct.Jobserver.html"],
["init","method","jobserver::Jobserver","Initializes (or replaces) the process's jobserver.","jobserver/struct.Jobserver.html#method.init"],
["limit","method","jobserver::Jobserver","Returns the global concurrency budget -j (always >= 1).","jobserver/struct.Jobserver.html#method.limit"],
["configure_command","method","jobserver::Jobserver","Passes the active standard jobserver handle to a child command via CARGO_MAKEFLAGS and MAKEFLAGS.","jobserver/struct.Jobserver.html#method.configure_command"],
["acquire_up_to","method","jobserver::Jobserver","Non-blocking acquisition of up to want extra tokens from the pool.","jobserver/struct.Jobserver.html#method.acquire_up_to"],
["try_acquire","method","jobserver::Jobserver","Non-blocking acquisition of a single extra token from the pool.","jobserver/struct.Jobserver.html#method.try_acquire"],
["Tokens","struct","jobserver","RAII guard for tokens acquired from the global jobserver. Dropping it returns all held tokens to the pool.","jobserver/struct.Tokens.html"],
["empty","method","jobserver::Tokens","Creates an empty token guard holding zero tokens.","jobserver/struct.Tokens.html#method.empty"],
["count","method","jobserver::Tokens","Returns the number of tokens currently held by this guard.","jobserver/struct.Tokens.html#method.count"],
["split_one","method","jobserver::Tokens","Splits off a single token into its own guard (for moving to a worker).","jobserver/struct.Tokens.html#method.split_one"],
];
