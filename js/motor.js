/* Elige la cafetera. No hace falta tocarlo: se guía por los datos de productos.js. */
(function (raiz) {
  var GAMA = { "€": 1, "€€": 2, "€€€": 3 };

  var PREGUNTAS = [
    { clave: "p", titulo: "¿Cuánto quieres gastar?", ayuda: "Solo la cafetera, sin café ni accesorios.", opciones: [
      ["1", "Entre 150 y 250 €", "Lo justo para empezar bien"],
      ["2", "Entre 250 y 400 €", "Algo más de comodidad"],
      ["3", "Entre 400 y 600 €", "Con molinillo o más funciones"]] },
    { clave: "c", titulo: "¿Cuántos cafés se hacen al día?", ayuda: "Cuenta los de toda la casa.", opciones: [
      ["1", "Uno", "El de la mañana"],
      ["2", "Dos o tres", "Lo normal en pareja"],
      ["4", "Cuatro o más", "Aquí no para la cafetera"]] },
    { clave: "t", titulo: "¿Cuánto tiempo quieres dedicarle?", ayuda: "Piensa en un lunes, no en un domingo.", opciones: [
      ["poco", "Pulsar un botón y listo", "Sin moler ni prensar"],
      ["medio", "Unos minutos no me importan", "Si es sencillo"],
      ["mucho", "Quiero aprender a hacerlo", "El ritual es parte del plan"]] },
    { clave: "l", titulo: "¿Cómo tomas el café?", ayuda: "", opciones: [
      ["sin", "Solo, sin leche", "Espresso o americano"],
      ["con", "Con leche", "Cortado, capuchino, café con leche"],
      ["ambos", "De las dos formas", "Depende del día o de quién"]] },
    { clave: "e", titulo: "¿Cuánto sitio hay en la encimera?", ayuda: "Ancho libre. Un folio mide 21 cm por el lado corto.", opciones: [
      ["poco", "Muy poco", "Hasta 20 cm"],
      ["medio", "Un hueco normal", "Entre 20 y 30 cm"],
      ["mucho", "Sitio de sobra", "Más de 30 cm"]] }
  ];

  var ANCHO = { poco: 20, medio: 30, mucho: 999 };

  function leer(consulta) {
    var q = new URLSearchParams(consulta), r = {};
    for (var i = 0; i < PREGUNTAS.length; i++) {
      var P = PREGUNTAS[i], v = q.get(P.clave);
      if (!P.opciones.some(function (o) { return o[0] === v; })) return null;
      r[P.clave] = v;
    }
    return r;
  }

  function puntos(x, r) {
    var s = 0, auto = x.tipo === "superautomatica", g = GAMA[x.gama], p = +r.p;
    if (x.ancho_cm > ANCHO[r.e]) s -= 1000;                // no cabe: pesa más que todo
    if (r.t === "poco") s += auto ? 50 : 0;
    if (r.t === "medio") s += auto ? 18 : 14;
    if (r.t === "mucho") s += auto ? -10 : 35 + (x.molinillo ? 6 : 0);
    if (r.l === "con") s += x.leche === "automatica" ? (r.t === "mucho" ? 4 : 24) : (r.t === "mucho" ? 14 : 6);
    if (r.l === "ambos") s += x.leche === "automatica" ? (r.t === "mucho" ? 2 : 14) : 8;
    if (r.l === "sin") s += x.leche === "automatica" ? -6 : 8;
    if (r.c === "4") s += (auto ? 16 : 0) + (x.deposito_l >= 1.8 ? 10 : -6);
    if (r.c === "2") s += x.deposito_l >= 1.4 ? 4 : 0;
    if (r.c === "1") s += 6 * (3 - g);                      // para un café al día, no gastar de más
    s += 8 - 7 * Math.abs(p - g);                           // cerca de tu gama
    if (x.molinillo && !auto) s += p === 3 ? 6 : 0;
    return s;
  }

  function recomendar(r, productos) {
    var p = +r.p;
    function orden(lista) {
      return lista.slice().sort(function (a, b) {
        return puntos(b, r) - puntos(a, r) || GAMA[a.gama] - GAMA[b.gama] || a.id.localeCompare(b.id);
      });
    }
    var dentro = orden(productos.filter(function (x) { return GAMA[x.gama] <= p; }));
    var fuera = productos.filter(function (x) { return GAMA[x.gama] > p; })
      .sort(function (a, b) { return GAMA[a.gama] - GAMA[b.gama] || puntos(b, r) - puntos(a, r); });
    var todos = dentro.concat(fuera);
    var principal = todos[0];
    // La alternativa sale de tu presupuesto siempre que se pueda; si hay empate cercano, de otro tipo.
    var resto = (dentro.length > 1 ? dentro : todos).filter(function (x) { return x !== principal; });
    resto.sort(function (a, b) {
      var extra = function (x) { return puntos(x, r) + (x.tipo !== principal.tipo ? 10 : 0); };
      return extra(b) - extra(a) || a.id.localeCompare(b.id);
    });
    var alternativa = resto[0];
    // Pide un botón pero en su hueco solo cabe una manual: enseña la automática para que compare.
    if (r.t === "poco" && principal.tipo === "manual") {
      var botonera = orden(resto.filter(function (x) { return x.tipo === "superautomatica"; }))[0];
      if (botonera) alternativa = botonera;
    }
    return { principal: principal, alternativa: alternativa };
  }

  function cm(n) { return String(n).replace(".", ","); }

  // Explica la elección respuesta por respuesta. ok:false = pega que conviene saber.
  function motivos(x, r) {
    var auto = x.tipo === "superautomatica", g = GAMA[x.gama], p = +r.p, m = [];
    function add(tema, ok, texto) { m.push({ tema: tema, ok: ok, texto: texto }); }

    if (g > p) add("Presupuesto", false, "Se sale de lo que querías gastar.");
    else if (g < p) add("Presupuesto", true, "Cuesta menos de tu tope, y te sobra para café y accesorios.");
    else add("Presupuesto", true, "Entra en la gama que has elegido.");

    if (r.c === "4") {
      if (x.deposito_l >= 1.8) add("Cafés al día", true, "Depósito amplio para no rellenar cada dos por tres.");
      else add("Cafés al día", false, "Con cuatro o más cafés rellenarás el agua a menudo.");
    } else if (r.c === "2") add("Cafés al día", true, "Para dos o tres cafés va bien de tamaño.");
    else add("Cafés al día", true, "Para un café al día tiene capacidad de sobra.");

    if (r.t === "poco") {
      if (auto) add("Tiempo", true, "Muele y prepara sola: pulsas y esperas.");
      else add("Tiempo", false, "No es automática: tendrás que dosificar, prensar y limpiar.");
    } else if (r.t === "medio") {
      add("Tiempo", true, auto ? "Te ahorra casi todo el trabajo." : "El proceso es corto cuando le coges el truco.");
    } else {
      if (auto) add("Tiempo", false, "Lo hace casi todo sola: vas a aprender poco con ella.");
      else add("Tiempo", true, x.molinillo ? "Ajustas molienda, dosis y leche a tu manera." : "Tú dosificas y prensas: es la forma de aprender.");
    }

    if (r.l === "sin") {
      if (x.leche === "automatica") add("Leche", true, "Hace café solo; el sistema de leche puedes no usarlo.");
      else add("Leche", true, "Hace café solo y no pagas un sistema de leche automático.");
    } else if (x.leche === "automatica") add("Leche", true, "Prepara la leche sola.");
    else add("Leche", r.t !== "poco", "La leche la espumas tú con la lanza de vapor.");

    if (x.ancho_cm > ANCHO[r.e]) add("Espacio", false, "Mide unos " + cm(x.ancho_cm) + " cm de ancho: puede que no te quepa. Mide antes.");
    else add("Espacio", true, "Con unos " + cm(x.ancho_cm) + " cm de ancho, cabe en tu hueco.");

    if (!x.molinillo) add("Café", false, "Necesitarás café molido para espresso o un molinillo aparte.");
    return m;
  }

  var api = { PREGUNTAS: PREGUNTAS, leer: leer, recomendar: recomendar, motivos: motivos, puntos: puntos };
  if (typeof module !== "undefined") module.exports = api; else raiz.Motor = api;
})(this);
