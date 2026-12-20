(function () {
  // Inject theme override CSS so both older and newer fero doc pages support Auto/Light/Dark.
  var st = document.createElement("style");
  st.textContent =
    ':root[data-theme="light"]{--bg:#fff;--fg:#000;--side:#f5f5f5;--border:#e0e0e0;--code-bg:#f5f5f5;--link:#3873ad;' +
    '--struct:#ad378a;--enum:#ad378a;--trait:#6e4fc9;--fn:#ad7c37;--mod:#3873ad;--type:#ad378a;--constant:#3873ad;--macro:#068000;' +
    '--kw:#8959a8;--string:#718c00;--comment:#8e908c;--number:#c82829;--attr:#c82829;--escape:#3e999f;--prop:#3873ad;--tag:#c82829;--diff-add:#068000;--diff-del:#c82829;}' +
    ':root[data-theme="light"] .docblock blockquote{color:#555;}:root[data-theme="light"] #results .path{color:#666;}' +
    ':root[data-theme="dark"]{--bg:#1e1e1e;--fg:#ddd;--side:#2a2a2a;--border:#444;--code-bg:#2a2a2a;--link:#79aee8;' +
    '--struct:#e57fc7;--enum:#e57fc7;--trait:#b78cf2;--fn:#e5c07b;--mod:#79aee8;--type:#e57fc7;--constant:#79aee8;--macro:#98c379;' +
    '--kw:#c792ea;--string:#b5d07a;--comment:#8a8a8a;--number:#f78c6c;--attr:#f78c6c;--escape:#56b6c2;--prop:#79aee8;--tag:#e06c75;--diff-add:#98c379;--diff-del:#e06c75;}' +
    ':root[data-theme="dark"] .docblock blockquote{color:#aaa;}:root[data-theme="dark"] #results .path{color:#999;}' +
    '.search input,#fero-ver-select,#fero-theme-select{background:var(--bg);color:var(--fg);border:1px solid var(--border);border-radius:4px;}';
  document.head.appendChild(st);
  function applyTheme(mode) {
    if (mode === "light" || mode === "dark") {
      document.documentElement.setAttribute("data-theme", mode);
    } else {
      document.documentElement.removeAttribute("data-theme");
      mode = "auto";
    }
    var s1 = document.getElementById("fero-theme-select");
    if (s1) s1.value = mode;
    var s2 = document.getElementById("theme-select");
    if (s2) s2.value = mode;
  }
  applyTheme(localStorage.getItem("fero-theme") || "auto");

  var sc = document.currentScript;
  if (!sc) return;
  var crate = sc.getAttribute("data-fero-registry-crate");
  var curVers = sc.getAttribute("data-fero-registry-vers");
  var depth = parseInt(sc.getAttribute("data-fero-registry-depth") || "0", 10);
  var sidebar = document.querySelector(".sidebar");
  if (!sidebar) return;
  var existingTheme = document.getElementById("theme-select");
  var themeHtml = existingTheme ? "" :
    "<label style=\"display:block;margin-top:6px;\">Theme: <select id=\"fero-theme-select\" style=\"padding:2px 6px;font:inherit;\">" +
    "<option value=\"auto\">Auto</option><option value=\"light\">Light</option><option value=\"dark\">Dark</option></select></label>";
  var box = document.createElement("div");
  box.style.cssText = "margin:0 0 12px;padding:8px 0;border-bottom:1px solid var(--border);font-size:0.88em;";
  if (crate === "__std__") {
    var upToReg = "";
    for (var k = 0; k < depth + 2; k++) upToReg += "../";
    box.innerHTML = "<div style=\"margin-bottom:4px;\"><a href=\"" + upToReg + "index.html\">&larr; Registry</a></div>" +
      "<div style=\"color:var(--comment);font-size:0.9em;\">Fero Standard Library (" + curVers + ")</div>" +
      themeHtml;
    sidebar.insertBefore(box, sidebar.firstChild);
  } else {
    var upToCrate = "";
    for (var i = 0; i < depth + 1; i++) upToCrate += "../";
    var upToRoot = upToCrate + "../../";
    box.innerHTML = "<div style=\"margin-bottom:6px;\"><a href=\"" + upToRoot + "crates/" + crate + "/index.html\">&larr; Registry</a></div>" +
      "<label style=\"display:block;\">Version: <select id=\"fero-ver-select\" style=\"max-width:140px;padding:2px 6px;font:inherit;\"><option>" + curVers + "</option></select></label>" +
      themeHtml;
    sidebar.insertBefore(box, sidebar.firstChild);
    fetch(upToCrate + "versions.json").then(function (r) { return r.json(); }).then(function (list) {
      var sel = document.getElementById("fero-ver-select");
      if (!sel || !Array.isArray(list)) return;
      sel.innerHTML = "";
      for (var j = 0; j < list.length; j++) {
        var opt = document.createElement("option");
        opt.value = list[j].vers;
        opt.textContent = list[j].vers + (list[j].yanked ? " (yanked)" : "");
        if (list[j].vers === curVers) opt.selected = true;
        sel.appendChild(opt);
      }
      sel.addEventListener("change", function () {
        var target = sel.value;
        var modName = crate.replace(/-/g, "_");
        location.href = upToCrate + target + "/" + modName + "/index.html";
      });
    }).catch(function () {});
  }
  var tsel = document.getElementById("fero-theme-select");
  if (tsel) {
    applyTheme(localStorage.getItem("fero-theme") || "auto");
    tsel.addEventListener("change", function () {
      var v = tsel.value;
      if (v === "light" || v === "dark") localStorage.setItem("fero-theme", v);
      else localStorage.removeItem("fero-theme");
      applyTheme(v);
    });
  }
})();
