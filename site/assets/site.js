// Theme menu and the downloads list. No libraries, no cookies; the theme is
// kept in localStorage and nothing else is stored.
(function () {
  var THEMES = ["calm", "midnight", "nerdy", "terminal"];
  var root = document.documentElement;

  function mark() {
    var cur = root.getAttribute("data-theme");
    document.querySelectorAll("[data-theme-set]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-theme-set") === cur));
    });
  }
  document.querySelectorAll("[data-theme-set]").forEach(function (b) {
    b.addEventListener("click", function () {
      var t = b.getAttribute("data-theme-set");
      if (THEMES.indexOf(t) < 0) return;
      root.setAttribute("data-theme", t);
      try { localStorage.setItem("gambeta-theme", t); } catch (e) {}
      mark();
    });
  });
  document.addEventListener("click", function (e) {
    var d = document.querySelector(".themes[open]");
    if (d && !d.contains(e.target)) d.removeAttribute("open");
  });
  document.addEventListener("keydown", function (e) {
    var d = document.querySelector(".themes[open]");
    if (e.key === "Escape" && d) { d.removeAttribute("open"); d.querySelector("summary").focus(); }
  });
  mark();

  // Downloads: read the latest release from GitHub and list its files.
  var box = document.getElementById("release");
  if (!box) return;
  var status = document.getElementById("release-status");
  var list = document.getElementById("release-assets");
  var t = function (k) { return box.getAttribute("data-" + k); };
  var ua = (navigator.userAgentData && navigator.userAgentData.platform || navigator.platform || "").toLowerCase();
  var mine = /mac/.test(ua) ? "darwin" : /win/.test(ua) ? "windows" : /linux|x11/.test(ua) ? "linux" : "";
  var OS = { darwin: "macOS", linux: "Linux", windows: "Windows" };
  var ARCH = { amd64: "Intel / AMD 64-bit", arm64: "ARM 64-bit (Apple silicon)" };

  status.textContent = t("loading");
  fetch("https://api.github.com/repos/GermanDZ/gambeta/releases/latest", { headers: { Accept: "application/vnd.github+json" } })
    .then(function (r) { if (r.status === 404) return null; if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(function (rel) {
      if (!rel || !rel.assets || !rel.assets.length) { status.textContent = t("none"); return; }
      status.textContent = t("latest") + ": " + rel.tag_name;
      var sums = null, files = [];
      rel.assets.forEach(function (a) {
        if (/SHA256SUMS/i.test(a.name)) { sums = a; return; }
        var m = a.name.match(/_(darwin|linux|windows)_(amd64|arm64)\./);
        if (m) files.push({ a: a, os: m[1], arch: m[2] });
      });
      files.sort(function (x, y) { return (y.os === mine) - (x.os === mine) || x.os.localeCompare(y.os) || x.arch.localeCompare(y.arch); });
      files.forEach(function (f) {
        var c = document.createElement("article");
        c.className = "card asset" + (f.os === mine ? " yours" : "");
        var h = document.createElement("h3"); h.textContent = OS[f.os] + (f.os === mine ? " · " + t("yours") : "");
        var p = document.createElement("p"); p.textContent = ARCH[f.arch];
        var l = document.createElement("a"); l.className = "btn" + (f.os === mine ? " primary" : ""); l.href = f.a.browser_download_url;
        l.textContent = f.a.name + " (" + (f.a.size / 1048576).toFixed(1) + " MB)";
        c.appendChild(h); c.appendChild(p); c.appendChild(l); list.appendChild(c);
      });
      if (sums) {
        var s = document.createElement("p"); var a = document.createElement("a");
        a.href = sums.browser_download_url; a.textContent = t("checksums"); s.appendChild(a); list.insertAdjacentElement("afterend", s);
      }
    })
    .catch(function () { status.textContent = t("fail"); });
})();
