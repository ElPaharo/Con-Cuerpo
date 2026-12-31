(function () {
  var zona = document.getElementById("resultado");
  var r = Motor.leer(location.search);
  var lista = window.PRODUCTOS;
  var AVISO = "En calidad de Afiliado de Amazon, obtengo ingresos por las compras adscritas que cumplen los requisitos aplicables.";

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) { return "&#" + c.charCodeAt(0) + ";"; });
  }
  function fallo(titulo, texto) {
    zona.innerHTML = '<div class="vacio"><h1>' + titulo + '</h1><p>' + texto + '</p><a class="boton" href="test.html">Hacer el test</a></div>';
  }
  if (!lista || lista.length < 2) return fallo("No se han podido cargar las cafeteras", "Vuelve a intentarlo en unos minutos.");
  if (!r) return fallo("Aún no hay resultado", "Responde cinco preguntas y te digo qué cafetera encaja contigo.");

  var sel = Motor.recomendar(r, lista);

  function boton(x) {
    var url = /^https:\/\//i.test(x.enlace || "") ? x.enlace : "";
    var b = url
      ? '<a class="boton" href="' + esc(url) + '" target="_blank" rel="sponsored nofollow noopener">Ver en Amazon<span class="oculto">: ' + esc(x.nombre) + ' (se abre en otra pestaña)</span></a>'
      : '<button class="boton" type="button" disabled>Ver en Amazon</button><p class="pendiente">Enlace todavía no disponible.</p>';
    return b + '<p class="afiliado">' + AVISO + '</p>';
  }

  function ficha(x, principal) {
    var m = Motor.motivos(x, r);
    var tipo = x.tipo === "manual" ? "Manual con portafiltro" : "Superautomática";
    var H = principal ? "h1" : "h2", S = principal ? "h2" : "h3";
    return '<article class="ficha' + (principal ? " principal" : " alternativa") + '">' +
      '<header><' + H + '>' + (principal ? "Te encaja la " : "O, si no, la ") + esc(x.nombre) + '</' + H + '>' +
      '<p class="datos"><span class="gama" aria-label="Gama de precio ' + x.gama.length + ' de 3">' + esc(x.gama) + '</span> <span>' + tipo + '</span></p></header>' +
      '<div class="foto"><img src="img/' + esc(x.ilustracion) + '.svg" width="240" height="220" alt="Dibujo orientativo de una cafetera ' + (x.tipo === "manual" ? "manual" : "superautomática") + '"></div>' +
      '<p class="resumen">' + esc(x.resumen) + '</p>' +
      (principal ? boton(x) : "") +
      '<' + S + ' class="apartado">Por qué, según tus respuestas</' + S + '><dl class="porque">' +
      m.map(function (f) {
        return '<div class="' + (f.ok ? "si" : "ojo") + '"><dt>' + f.tema + (f.ok ? "" : '<span class="marca">Ojo</span>') + '</dt><dd>' + esc(f.texto) + '</dd></div>';
      }).join("") + '</dl>' +
      '<div class="balance"><div><' + S + ' class="apartado">A favor</' + S + '><ul class="pros">' + x.pros.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + '</ul></div>' +
      '<div><' + S + ' class="apartado">En contra</' + S + '><ul class="contras">' + x.contras.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + '</ul></div></div>' +
      boton(x) + '</article>';
  }

  zona.innerHTML = ficha(sel.principal, true) + ficha(sel.alternativa, false) +
    '<p class="nota">La elección sale de comparar tus respuestas con las características de cada modelo. No he probado estas cafeteras: comprueba medidas y precio en Amazon antes de comprar.</p>' +
    '<p class="repetir"><a href="test.html">Repetir el test</a></p>';
  document.title = "Tu cafetera: " + sel.principal.nombre + " | Con Cuerpo";
})();
