(function () {
  var input = document.getElementById("search");
  var results = document.getElementById("results");
  var content = document.getElementById("content");
  if (!input) return;
  var ROOT = window.FERO_ROOT || "";
  function esc(s) { return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function run(q) {
    q = q.trim().toLowerCase();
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
    var html = "<h1 class=\"title\">Search results for \"" + esc(q) + "\"</h1>";
    if (!found.length) {
      html += "<p>No matching crates.</p>";
    } else {
      html += "<table>";
      for (var j = 0; j < found.length; j++) {
        var c = found[j][2];
        html += "<tr><td><a class=\"mod\" href=\"" + ROOT + "crates/" + esc(c.name) + "/index.html\">" + esc(c.name) + "</a> <span class=\"ver\">" + esc(c.vers) + "</span></td><td>" + esc(c.desc) + "</td></tr>";
      }
      html += "</table>";
    }
    results.innerHTML = html;
    results.hidden = false;
    content.hidden = true;
  }
  input.addEventListener("input", function () { run(input.value); });
  document.addEventListener("keydown", function (ev) {
    if (document.activeElement !== input && (ev.key === "s" || ev.key === "S" || ev.key === "/")) {
      ev.preventDefault(); input.focus();
    } else if (ev.key === "Escape" && document.activeElement === input) {
      input.value = ""; run(""); input.blur();
    }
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
  var times = document.querySelectorAll("time[datetime]");
  for (var ti = 0; ti < times.length; ti++) {
    var el = times[ti];
    var d = new Date(el.getAttribute("datetime"));
    if (!isNaN(d.getTime())) {
      var pad = function (n) { return n < 10 ? "0" + n : "" + n; };
      el.textContent = d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()) + " " + pad(d.getHours()) + ":" + pad(d.getMinutes());
    }
  }
  var params = new URLSearchParams(location.search);
  if (params.get("search")) { input.value = params.get("search"); run(input.value); }
})();
