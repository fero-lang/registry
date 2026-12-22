(function () {
  var input = document.getElementById("search");
  var results = document.getElementById("results");
  var content = document.getElementById("content");
  if (!input) return;
  var KINDS = { mod: "mod", struct: "struct", enum: "enum", trait: "trait", fn: "fn", type: "type", constant: "constant", static: "static", macro: "macro", attr: "attr", derive: "derive", primitive: "primitive", method: "method" };
  function esc(s) { return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function run(q) {
    q = q.trim().toLowerCase();
    if (!q || typeof SEARCH_INDEX === "undefined") { results.hidden = true; content.hidden = false; return; }
    var parts = q.split("::");
    var last = parts[parts.length - 1];
    var found = [];
    for (var i = 0; i < SEARCH_INDEX.length; i++) {
      var e = SEARCH_INDEX[i], name = e[0].toLowerCase();
      var full = (e[2] ? e[2] + "::" : "") + name;
      var s = -1;
      if (name === last) s = 0; else if (name.indexOf(last) === 0) s = 1; else if (name.indexOf(last) > 0) s = 2;
      else if (e[3].toLowerCase().indexOf(q) >= 0) s = 3;
      if (s >= 0 && parts.length > 1 && full.toLowerCase().indexOf(q) < 0) s = -1;
      if (s >= 0) found.push([s, e[1] === "method" ? 1 : 0, name.length, full, e]);
    }
    found.sort(function (a, b) { return a[0] - b[0] || a[1] - b[1] || a[2] - b[2] || (a[3] < b[3] ? -1 : 1); });
    var html = "<h1 class=\"title\">Results for " + esc(q) + "</h1>";
    if (!found.length) html += "<p>No results.</p>";
    html += "<table>";
    for (var j = 0; j < found.length && j < 200; j++) {
      var e = found[j][4];
      html += "<tr><td><a class=\"" + (KINDS[e[1]] || "") + "\" href=\"" + ROOT + "/" + e[4] + "\"><span class=\"path\">" + esc(e[2] ? e[2] + "::" : "") + "</span>" + esc(e[0]) + "</a></td><td>" + esc(e[3]) + "</td></tr>";
    }
    html += "</table>";
    results.innerHTML = html;
    results.hidden = false;
    content.hidden = true;
  }
  input.addEventListener("input", function () {
    run(input.value);
    var u = new URL(location.href);
    if (input.value) u.searchParams.set("search", input.value); else u.searchParams.delete("search");
    history.replaceState(null, "", u.toString());
  });
  document.addEventListener("keydown", function (ev) {
    if (document.activeElement !== input && (ev.key === "s" || ev.key === "S" || ev.key === "/")) { ev.preventDefault(); input.focus(); }
    else if (ev.key === "Escape" && document.activeElement === input) { input.value = ""; run(""); input.blur(); }
  });
  var tsel = document.getElementById("theme-select");
  if (tsel) {
    var cur = localStorage.getItem("fero-theme") || "auto";
    tsel.value = (cur === "light" || cur === "dark") ? cur : "auto";
    tsel.addEventListener("change", function () {
      var v = tsel.value;
      if (v === "light" || v === "dark") {
        localStorage.setItem("fero-theme", v);
        document.documentElement.setAttribute("data-theme", v);
      } else {
        localStorage.removeItem("fero-theme");
        document.documentElement.removeAttribute("data-theme");
      }
    });
  }
  function openTarget(hash) {
    var id = hash && hash.charAt(0) === '#' ? hash.slice(1) : "";
    if (!id) return;
    var el = document.getElementById(id);
    if (!el) return;
    var d = el.tagName === "DETAILS" ? el : (el.closest ? el.closest("details") : null);
    if (d) d.open = true;
  }
  window.addEventListener("hashchange", function () { openTarget(location.hash); });
  document.addEventListener("click", function (ev) {
    var a = ev.target && ev.target.closest ? ev.target.closest("a[href^='#']") : null;
    if (a) openTarget(a.getAttribute("href"));
  });
  openTarget(location.hash);
  var q = new URL(location.href).searchParams.get("search");
  if (q) { input.value = q; window.addEventListener("load", function () { run(q); }); }
})();
