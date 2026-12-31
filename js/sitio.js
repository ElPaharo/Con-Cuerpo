(function () {
  var s = window.SITIO || {};
  document.querySelectorAll("[data-dato]").forEach(function (n) {
    var k = n.getAttribute("data-dato"), v = s[k];
    if (v) { n.textContent = v; n.classList.remove("falta"); }
  });
})();
