(function () {
  var P = Motor.PREGUNTAS, resp = {}, paso = 0;
  var caja = document.getElementById("pregunta"), atras = document.getElementById("atras");
  var barra = document.getElementById("progreso"), cuenta = document.getElementById("cuenta");
  var capas = document.querySelectorAll(".vaso .capa");

  function el(tag, clase, texto) {
    var n = document.createElement(tag);
    if (clase) n.className = clase;
    if (texto) n.textContent = texto;
    return n;
  }

  function pintar(mover) {
    var q = P[paso];
    caja.textContent = "";
    var h = el("h1", "", q.titulo); h.tabIndex = -1; h.id = "titulo";
    caja.appendChild(h);
    if (q.ayuda) caja.appendChild(el("p", "ayuda", q.ayuda));
    var lista = el("div", "opciones");
    lista.setAttribute("role", "group"); lista.setAttribute("aria-labelledby", "titulo");
    q.opciones.forEach(function (o) {
      var b = el("button", "opcion"); b.type = "button";
      b.setAttribute("aria-pressed", resp[q.clave] === o[0] ? "true" : "false");
      b.appendChild(el("strong", "", o[1]));
      b.appendChild(el("span", "", o[2]));
      b.addEventListener("click", function () { elegir(o[0]); });
      lista.appendChild(b);
    });
    caja.appendChild(lista);
    cuenta.textContent = "Pregunta " + (paso + 1) + " de " + P.length;
    barra.setAttribute("aria-valuenow", paso + 1);
    barra.setAttribute("aria-valuetext", cuenta.textContent);
    barra.firstElementChild.style.transform = "scaleX(" + (paso + 1) / P.length + ")";
    capas.forEach(function (c, i) { c.classList.toggle("llena", i < paso); });
    atras.querySelector("span").textContent = paso ? "Volver" : "Inicio";
    if (mover) { h.focus({ preventScroll: true }); window.scrollTo(0, 0); }
  }

  function elegir(valor) {
    resp[P[paso].clave] = valor;
    history.replaceState({ paso: paso, resp: resp }, "");
    if (paso === P.length - 1) {
      location.href = "resultado.html?" + new URLSearchParams(resp).toString();
      return;
    }
    paso++;
    history.pushState({ paso: paso, resp: resp }, "");
    pintar(true);
  }

  atras.addEventListener("click", function () {
    if (paso) history.back(); else location.href = "index.html";
  });
  window.addEventListener("popstate", function (e) {
    if (!e.state) return;
    paso = e.state.paso; resp = Object.assign({}, resp, e.state.resp); pintar(true);
  });

  if (history.state) { paso = history.state.paso; resp = history.state.resp; }
  else history.replaceState({ paso: 0, resp: resp }, "");
  pintar(false);
})();
