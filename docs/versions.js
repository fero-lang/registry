(function () {
  var sc = document.currentScript;
  if (!sc) return;
  var crate = sc.getAttribute("data-fero-registry-crate");
  var curVers = sc.getAttribute("data-fero-registry-vers");
  var depth = parseInt(sc.getAttribute("data-fero-registry-depth") || "0", 10);
  var upToCrate = "";
  for (var i = 0; i < depth + 1; i++) upToCrate += "../";
  var upToRoot = upToCrate + "../../";
  var sidebar = document.querySelector(".sidebar");
  if (!sidebar) return;
  var box = document.createElement("div");
  box.style.cssText = "margin:0 0 12px;padding:8px 0;border-bottom:1px solid var(--border);font-size:0.88em;";
  box.innerHTML = "<div style=\"margin-bottom:6px;\"><a href=\"" + upToRoot + "crates/" + crate + "/index.html\">&larr; Registry</a></div>" +
    "<label style=\"display:block;\">Version: <select id=\"fero-ver-select\" style=\"max-width:140px;\"><option>" + curVers + "</option></select></label>";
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
})();
