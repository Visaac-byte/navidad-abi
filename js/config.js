/* =====================================================================
   CONFIGURACIÓN DEL REGALO
   ---------------------------------------------------------------------
   Isaac: todo lo que puedes cambiar está en este archivo.
   - Escribe siempre entre comillas "así".
   - No borres las comas al final de cada línea.
   - Guarda el archivo y recarga la página para ver los cambios.
   ===================================================================== */

window.CONFIG = {

  /* ---------- Nombres ---------- */
  nombres: {
    ella: "Abigail",
    el: "Isaac",
  },

  /* ---------- Portada (index.html) ---------- */
  portada: {
    titulo: "Un regalo muy especial",
    // Tu frase personal. Aparece debajo del sobre, antes del botón.
    frase: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.",
    boton: "Abrir mi regalo de Navidad 🎁",
  },

  /* ---------- Foto principal (después del pino) ---------- */
  fotoPrincipal: {
    ruta: "./img/principal.jpg",
    texto: "El mejor regalo de Navidad es tenerte",
  },

  /* ---------- Nuestra canción ---------- */
  cancion: {
    titulo: "se me sale",
    artista: "Grupo Frontera",
    enlace: "https://open.spotify.com/track/0ot4EnQroudoSofYXOfgsU",
    embed: "https://open.spotify.com/embed/track/0ot4EnQroudoSofYXOfgsU",
  },

  /* ---------- Los 4 regalos (rutas de las fotos) ---------- */
  regalos: [
    "./img/regalo1.jpg",
    "./img/regalo2.jpg",
    "./img/regalo3.jpg",
    "./img/regalo4.jpg",
  ],

  /* ---------- La carta ----------
     Cada elemento de "parrafos" es un párrafo que aparece por separado. */
  carta: {
    saludo: "Abigail:",
    parrafos: [
      "Has sido el imprevisto más lindo que me pasó este año. No estabas en mis planes, y ahora no me imagino un plan donde no estés.",
      "Llevamos años conociéndonos, y míranos: por fin las cosas se dieron. No antes, cuando quizá no habríamos sabido cuidarlo, sino justo en el momento correcto y con la persona correcta.",
      "Me gusta lo que soy cuando estoy contigo. Me gusta que lo más sencillo, contigo, se vuelva un buen recuerdo. Y me gusta pensar en todo lo que todavía nos falta por vivir.",
      "Esta Navidad no necesito pedir nada. Lo que quería ya me contesta los mensajes.",
      "Gracias por llegar, y sobre todo por quedarte.",
    ],
    despedida: "Con todo mi corazón,",
    firma: "Isaac ❤️",
  },

  /* ---------- Lugares del mapa ----------
     "busqueda" es lo que se busca en Google Maps. */
  lugares: [
    { emoji: "💫", titulo: "Donde nos conocimos", busqueda: "Río Bravo, Tamaulipas" },
    { emoji: "🌳", titulo: "Nuestra primera cita", busqueda: "Parque Cultural Reynosa, Reynosa, Tamaulipas" },
    { emoji: "🌊", titulo: "Nuestra primera salida juntos", busqueda: "South Padre Island, Texas" },
  ],

  /* ---------- Trivia ----------
     La respuesta correcta SIEMPRE es la "b". Escribe tus preguntas aquí. */
  trivia: [
    { pregunta: "Pregunta 1", a: "Opción A", b: "Opción B (correcta)", c: "Opción C" },
    { pregunta: "Pregunta 2", a: "Opción A", b: "Opción B (correcta)", c: "Opción C" },
    { pregunta: "Pregunta 3", a: "Opción A", b: "Opción B (correcta)", c: "Opción C" },
  ],

  /* ---------- Boleto final ---------- */
  boleto: {
    destino: "NASA Museum",
    lugar: "Space Center Houston",
    ciudad: "Houston, TX 🚀",
    fecha: "Cuando tú digas",
  },

  /* ---------- Detalle secreto (5 toques a la estrella del pino) ---------- */
  secreto: "Sabía que ibas a picarle a todo. Te quiero ⭐",
};
