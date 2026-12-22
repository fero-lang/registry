(function () {
  var input = document.getElementById("search");
  var results = document.getElementById("results");
  var content = document.getElementById("content");
  var ROOT = window.FERO_ROOT || "";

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

  // Localize ISO timestamps
  var times = document.querySelectorAll("time[datetime]");
  for (var ti = 0; ti < times.length; ti++) {
    var el = times[ti];
    var d = new Date(el.getAttribute("datetime"));
    if (!isNaN(d.getTime())) {
      var pad = function (n) { return n < 10 ? "0" + n : "" + n; };
      el.textContent = d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()) + " " + pad(d.getHours()) + ":" + pad(d.getMinutes());
    }
  }

  if (!input || !results || !content) return;
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function run(q) {
    q = (q || "").trim().toLowerCase();
    if (!q || !window.FERO_REGISTRY_INDEX) { results.hidden = true; content.hidden = false; return; }
    var list = window.FERO_REGISTRY_INDEX;
    var found = [];
    for (var i = 0; i < list.length; i++) {
      var c = list[i];
      var name = c.name.toLowerCase();
      var desc = (c.desc || "").toLowerCase();
      var kws = (c.kws || []).join(" ").toLowerCase();
      var cats = (c.cats || []).join(" ").toLowerCase();
      var score = -1;
      if (name === q) score = 0;
      else if (name.indexOf(q) === 0) score = 1;
      else if (name.indexOf(q) > 0) score = 2;
      else if (kws.indexOf(q) >= 0 || cats.indexOf(q) >= 0) score = 3;
      else if (desc.indexOf(q) >= 0) score = 4;
      if (score >= 0) found.push([score, name, c]);
    }
    found.sort(function (a, b) { return a[0] - b[0] || (a[1] < b[1] ? -1 : 1); });
    var html = "<div class=\"hero\"><div class=\"hero-heading-row\"><h1 class=\"title\">Search results for \"" + esc(q) + "\"</h1><sl-tag class=\"ver-tag\" size=\"small\" pill>" + found.length + " crate" + (found.length === 1 ? "" : "s") + "</sl-tag></div></div>";
    if (!found.length) {
      html += "<div class=\"surface-card empty-state\"><p>No matching crates found.</p></div>";
    } else {
      html += "<div class=\"crate-grid\">";
      for (var j = 0; j < found.length; j++) {
        var c = found[j][2];
        var mod = c.name.replace(/-/g, "_");
        html += "<article class=\"crate-card surface-card\">" +
          "<div class=\"crate-card-head\"><a class=\"crate-name\" href=\"" + ROOT + "crates/" + esc(c.name) + "/index.html\">" + esc(c.name) + "</a>" +
          "<div class=\"crate-badges\">" +
          (c.has_bins ? "<sl-tag class=\"cli-tag\" size=\"small\" pill>[cli]</sl-tag>" : "") +
          (c.vers ? "<sl-tag class=\"ver-tag\" size=\"small\" pill>v" + esc(c.vers) + "</sl-tag>" : "") + "</div></div>" +
          "<p class=\"crate-desc\">" + esc(c.desc || "") + "</p>" +
          "<div class=\"crate-card-foot\"><div class=\"crate-meta\">";
        for (var ci = 0; ci < (c.cats || []).length; ci++) {
          html += "<a class=\"meta-pill cat-pill\" href=\"" + ROOT + "categories/" + esc(c.cats[ci]) + "/index.html\">" + esc(c.cats[ci]) + "</a>";
        }
        html += "</div><div class=\"crate-actions\">" +
          (c.vers && c.has_lib !== false ? "<sl-button variant=\"default\" size=\"small\" href=\"" + ROOT + "docs/" + esc(c.name) + "/" + esc(c.vers) + "/" + esc(mod) + "/index.html\"><sl-icon slot=\"prefix\" name=\"book\"></sl-icon>Docs</sl-button>" : "") +
          "</div></div></article>";
      }
      html += "</div>";
    }
    results.innerHTML = html;
    results.hidden = false;
    content.hidden = true;
  }

  function onSearchInput() { run(input.value || ""); }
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
        run("");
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

  var params = new URLSearchParams(location.search);
  if (params.get("search")) {
    input.value = params.get("search");
    run(input.value);
  }
})();
