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
    el: "Jose Isaac",
  },

  /* ---------- Portada (index.html) ---------- */
  portada: {
    titulo: "Un regalo muy especial",
    // Tu frase personal. Aparece debajo del sobre, antes del botón.
    frase: "“Freud decía que las coincidencias no existen; que cuando nos topamos con alguien en realidad es porque ya lo habíamos visto antes con el rabillo del ojo y lo dejamos pasar. Pero se quedó ahí, en nuestro subconsciente, y no paramos hasta conseguirlo.”",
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
      "Has sido el imprevisto más lindo que me pasó este año. No estabas en mis planes y ahora no me imagino un plan donde no estés.",
      "Llevamos años conociéndonos y míranos: por fin las cosas se dieron. No antes, cuando quizá no habríamos sabido cuidarlo, sino justo en el momento correcto y con la persona correcta.",
      "Me gustan nuestras pláticas por horas en el coche, me gusta tu sonrisa, me gusta tu resiliencia. Y me gusta pensar en todo lo que todavía nos falta por vivir.",
      "Esta Navidad no necesito pedir nada. Lo que quería ya me contesta los mensajes.",
      "Gracias por llegar, y sobre todo por quedarte.",
    ],
    despedida: "Con todo mi corazón,",
    firma: "Jose Isaac ❤️",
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
    { pregunta: "¿Dónde nos vimos por primera vez?", a: "Reynosa", b: "Río Bravo", c: "París" },
    { pregunta: "¿Dónde fue nuestro primer beso?", a: "En la playa", b: "En el carro", c: "En la feria" },
    { pregunta: "¿En qué año te mandé mensaje por primera vez?", a: "2017", b: "2018", c: "2019" },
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
