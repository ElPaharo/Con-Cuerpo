/*  TUS CAFETERAS. Este es el único archivo que tienes que tocar para cambiarlas.

    Pega tu enlace de afiliado entre las comillas de  enlace: ""
    Mientras esté vacío, el botón "Ver en Amazon" sale desactivado.

    Campos:
      id           nombre corto sin espacios, distinto en cada cafetera
      nombre       como quieres que se vea
      tipo         "manual" (con portafiltro)  o  "superautomatica"
      gama         "€" (unos 150-250)  "€€" (250-400)  "€€€" (400-600)
      ancho_cm     ancho del aparato en centímetros (número, sin comillas)
      leche        "vapor" (espumas tú)  o  "automatica" (la hace sola)
      molinillo    true si lleva molinillo, false si no
      deposito_l   litros de agua (número con punto: 1.8)
      ilustracion  dibujo de la carpeta img/ (sin .svg)
      resumen      una frase
      pros/contras frases cortas entre comillas, separadas por comas

    Datos comprobados el 31/12/2026. Revisa gama y disponibilidad cada pocos meses.
    Referencia para buscar cada una en Amazon.es está en el comentario de encima.
*/
window.PRODUCTOS = [
  // Amazon.es: De'Longhi Dedica Arte EC885 (ASIN visto: B0B8DTVKPV)
  {
    id: "dedica-arte", nombre: "De'Longhi Dedica Arte EC885", tipo: "manual", gama: "€",
    ancho_cm: 15, leche: "vapor", molinillo: false, deposito_l: 1.1, ilustracion: "dedica",
    resumen: "Una manual muy estrecha para aprender sin llenar la encimera.",
    pros: ["Solo 15 cm de ancho", "Lanza de vapor para espumar la leche a tu gusto", "Admite café molido y monodosis ESE"],
    contras: ["No lleva molinillo", "Tienes que dosificar, prensar y limpiar el portafiltro", "Depósito de agua pequeño"],
    enlace: "https://link.amazon/B03xLBMeo"
  },
  // Amazon.es: Cecotec Cremmaet Compactccino (ASIN visto: B0BQ1JYHSX). Ojo: la versión "Steam" NO lleva leche automática.
  {
    id: "cremmaet-compactccino", nombre: "Cecotec Cremmaet Compactccino", tipo: "superautomatica", gama: "€",
    ancho_cm: 26, leche: "automatica", molinillo: true, deposito_l: 1.1, ilustracion: "cremmaet",
    resumen: "Superautomática con leche integrada en la gama más baja.",
    pros: ["Muele el grano y hace la leche sola", "Incluye depósito de leche", "Pantalla táctil para elegir la bebida"],
    contras: ["Depósito de agua pequeño (1,1 L)", "El circuito de leche hay que limpiarlo a menudo", "Mide el hueco: las fuentes dan entre 19 y 26 cm de ancho"],
    enlace: "https://link.amazon/B03uj2Pul"
  },
  // Amazon.es: Sage The Bambino SES450 (ASIN visto: B0BG8SJ62P). No es la "Bambino Plus".
  {
    id: "sage-bambino", nombre: "Sage The Bambino SES450", tipo: "manual", gama: "€€",
    ancho_cm: 19.5, leche: "vapor", molinillo: false, deposito_l: 1.4, ilustracion: "bambino",
    resumen: "Una manual compacta que calienta en segundos.",
    pros: ["Lista para usar en unos segundos", "Compacta: unos 19,5 cm de ancho", "Lanza de vapor para hacer microespuma"],
    contras: ["No lleva molinillo", "La leche la espumas tú", "Sacar un buen café pide práctica"],
    enlace: "https://link.amazon/B01JufEZa"
  },
  // Amazon.es: Philips Serie 2200 LatteGo EP2231/40 (ASIN visto: B07MMSWP78)
  {
    id: "philips-2200", nombre: "Philips Serie 2200 LatteGo EP2231", tipo: "superautomatica", gama: "€€",
    ancho_cm: 24.6, leche: "automatica", molinillo: true, deposito_l: 1.8, ilustracion: "philips",
    resumen: "Del grano a la taza, con leche incluida y pocos botones.",
    pros: ["Molinillo cerámico integrado", "Sistema de leche LatteGo sin tubos, fácil de enjuagar", "Depósito de agua de 1,8 L"],
    contras: ["Solo tres bebidas", "Alta (unos 43 cm): comprueba que cabe bajo el mueble", "Hace ruido al moler, como cualquier superautomática"],
    enlace: "https://link.amazon/B02nMqzvN"
  },
  // Amazon.es: Sage The Barista Express SES875 (ASIN visto: B07HRCQ7L3)
  {
    id: "sage-barista-express", nombre: "Sage The Barista Express SES875", tipo: "manual", gama: "€€€",
    ancho_cm: 32, leche: "vapor", molinillo: true, deposito_l: 2, ilustracion: "barista",
    resumen: "Manual con molinillo dentro, para quien quiere aprender en serio.",
    pros: ["Molinillo cónico integrado", "Controlas molienda, dosis y leche", "Todo en un solo aparato"],
    contras: ["Grande y pesada", "Tiene curva de aprendizaje", "Sin oferta puede pasar de 600 €"],
    enlace: "https://link.amazon/B048IMTZM"
  },
  // Amazon.es: De'Longhi Magnifica Evo ECAM290.61.B (comprueba el código exacto: hay varias Evo)
  {
    id: "magnifica-evo", nombre: "De'Longhi Magnifica Evo ECAM290.61", tipo: "superautomatica", gama: "€€€",
    ancho_cm: 24, leche: "automatica", molinillo: true, deposito_l: 1.8, ilustracion: "evo",
    resumen: "Superautomática cómoda para una casa con muchos cafés.",
    pros: ["Cinco bebidas con un toque", "Jarra de leche con sistema LatteCrema", "Depósito de 1,8 L y 250 g de grano"],
    contras: ["La jarra de leche va a la nevera y hay que limpiarla", "Hace ruido al moler, como cualquier superautomática", "Menos control sobre el café que una manual"],
    enlace: "https://link.amazon/B0b4fY7Pk"
  }
];
