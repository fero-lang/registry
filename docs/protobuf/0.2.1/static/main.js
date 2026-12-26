(function () {
  var input = document.getElementById("search");
  var results = document.getElementById("results");
  var content = document.getElementById("content");

  function setSelectValue(el, val) {
    if (!el) return;
    el.setAttribute("value", val);
    el.value = val;
    if (typeof queueMicrotask === "function") {
      queueMicrotask(function () { el.value = val; });
    }
  }

  function isDarkActive(mode) {
    if (mode === "dark") return true;
    if (mode === "light") return false;
    return Boolean(window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches);
  }

  function applyTheme(mode) {
    if (mode === "light" || mode === "dark") {
      document.documentElement.setAttribute("data-theme", mode);
    } else {
      document.documentElement.removeAttribute("data-theme");
      mode = "auto";
    }
    document.documentElement.classList.toggle("sl-theme-dark", isDarkActive(mode));
    var sel = document.getElementById("theme-select");
    setSelectValue(sel, mode);
    var ic = document.getElementById("theme-icon");
    if (ic) {
      ic.setAttribute("name", mode === "light" ? "sun" : mode === "dark" ? "moon" : "circle-half");
    }
  }

  applyTheme(localStorage.getItem("fero-theme") || "auto");
  var tsel = document.getElementById("theme-select");
  if (tsel) {
    function onThemeChange() {
      var v = tsel.value || "auto";
      if (v === "light" || v === "dark") localStorage.setItem("fero-theme", v);
      else localStorage.removeItem("fero-theme");
      applyTheme(v);
    }
    tsel.addEventListener("sl-change", onThemeChange);
    tsel.addEventListener("change", onThemeChange);
  }
  if (window.matchMedia) {
    window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", function () {
      if (!localStorage.getItem("fero-theme")) applyTheme("auto");
    });
  }

  // Mobile sidebar drawer
  var sidebar = document.getElementById("sidebar");
  var toggleBtn = document.getElementById("sidebar-toggle");
  var backdrop = document.getElementById("sidebar-backdrop");
  function setSidebarOpen(open) {
    if (!sidebar) return;
    sidebar.classList.toggle("open", open);
    if (backdrop) backdrop.hidden = !open;
  }
  if (toggleBtn) {
    toggleBtn.addEventListener("click", function () {
      setSidebarOpen(!sidebar.classList.contains("open"));
    });
  }
  if (backdrop) {
    backdrop.addEventListener("click", function () { setSidebarOpen(false); });
  }
  if (sidebar) {
    sidebar.addEventListener("click", function (ev) {
      if (ev.target && ev.target.closest && ev.target.closest("a")) {
        setSidebarOpen(false);
      }
    });
  }

  // Copy buttons on docblock code examples and install snippets
  var pres = document.querySelectorAll(".docblock pre, .install-card pre");
  for (var pi = 0; pi < pres.length; pi++) {
    var pre = pres[pi];
    var code = pre.querySelector("code");
    if (!code) continue;
    var btn = document.createElement("sl-copy-button");
    btn.className = "code-copy-btn";
    btn.value = code.textContent || "";
    pre.appendChild(btn);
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

  if (!input || !results || !content) return;
  var KINDS = { mod: "mod", bin: "bin", struct: "struct", enum: "enum", trait: "trait", fn: "fn", type: "type", constant: "constant", static: "static", macro: "macro", attr: "attr", derive: "derive", primitive: "primitive", method: "method" };
  function esc(s) { return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function run(q) {
    q = (q || "").trim().toLowerCase();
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
    var html = "<div class=\"main-heading\"><h1 class=\"title\"><span class=\"title-kind\">Results for </span>" + esc(q) + "</h1><span class=\"cfg-badge\">" + found.length + " match" + (found.length === 1 ? "" : "es") + "</span></div>";
    html += "<div class=\"surface-card results-card\">";
    if (!found.length) {
      html += "<div class=\"results-empty\">No matching symbols found.</div>";
    } else {
      html += "<table><tbody>";
      for (var j = 0; j < found.length && j < 200; j++) {
        var e = found[j][4];
        html += "<tr><td><span class=\"kind-pill\">" + esc(e[1]) + "</span><a class=\"" + (KINDS[e[1]] || "") + "\" href=\"" + ROOT + "/" + e[4] + "\"><span class=\"path\">" + esc(e[2] ? e[2] + "::" : "") + "</span>" + esc(e[0]) + "</a></td><td>" + esc(e[3]) + "</td></tr>";
      }
      html += "</tbody></table>";
    }
    html += "</div>";
    results.innerHTML = html;
    results.hidden = false;
    content.hidden = true;
  }
  function onSearchInput() {
    var val = input.value || "";
    run(val);
    var u = new URL(location.href);
    if (val) u.searchParams.set("search", val); else u.searchParams.delete("search");
    history.replaceState(null, "", u.toString());
  }
  input.addEventListener("sl-input", onSearchInput);
  input.addEventListener("sl-clear", onSearchInput);
  input.addEventListener("input", onSearchInput);

  function isEditableTarget(el) {
    if (!el) return false;
    var tag = (el.tagName || "").toUpperCase();
    return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || tag === "SL-INPUT" || tag === "SL-SELECT" || el.isContentEditable;
  }
  document.addEventListener("keydown", function (ev) {
    if (ev.key === "Escape") {
      if (sidebar && sidebar.classList.contains("open")) { setSidebarOpen(false); return; }
      if (document.activeElement === input || (input.shadowRoot && input.shadowRoot.activeElement)) {
        input.value = "";
        onSearchInput();
        input.blur();
      }
      return;
    }
    if (ev.ctrlKey || ev.metaKey || ev.altKey) return;
    if (!isEditableTarget(document.activeElement) && (ev.key === "s" || ev.key === "S" || ev.key === "/")) {
      ev.preventDefault();
      input.focus();
    }
  });
  var q = new URL(location.href).searchParams.get("search");
  if (q) {
    input.value = q;
    window.addEventListener("load", function () { run(q); });
  }
})();
