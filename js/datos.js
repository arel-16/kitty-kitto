/* =========================================================
   🍊  AQUÍ CAMBIAS TODO LO PERSONAL  🍊
   Solo edita los textos entre comillas. No borres las comas.
   ========================================================= */

const DATOS = {
  nombre: "ARACELI",
  apodo: "Mandarina",

  // Fecha en que empezaron (año, mes, día). OJO: el mes va de 0 a 11 → noviembre = 10
  inicio: new Date(2026, 10, 16, 0, 0, 0),

  // Tu nombre, para firmar la carta
  firma: "Tu Kitto, tu Corazón de Melón",

  // Lo que aparece debajo del dibujo que ella te hizo
  textoDibujo: [
    "Me dijiste: <i>“Siempre estaré para vos, recuérdalo”</i>.",
    "Lo recuerdo todos los días, mi Kitty 🎀",
    "Y yo también voy a estar siempre para ti, desde donde esté.",
  ],

  // Frases que van apareciendo mientras crecen las flores
  frases: [
    "Estas flores son para ti, mi amor 🌸",
    "Todavía no te abrazo y ya eres mi lugar favorito",
    "Eres mi Mandarina favorita 🍊",
    "Me enseñaste que puedo volver a confiar",
    "Gracias por no rendirte conmigo",
    "Algún día estas flores te las daré en persona 🩷",
  ],

  // "Lo que me encanta de ti"
  razones: [
    { texto: "Tu forma de quererme, siempre tan afectuosa, sin miedo a demostrarlo" },
    { texto: "Lo atenta que eres conmigo, en cada detalle" },
    { texto: "Lo cuidadora que eres: aunque estés lejos, me cuidas como nadie" },
    { texto: "Que me enseñaste a confiar otra vez" },
    { texto: "Dormir en llamada contigo y sentir que estás aquí" },
    { texto: "Que siempre buscas que hagamos algo juntos" },
  ],

  // Fotos: pon tus fotos en la carpeta "fotos" con estos nombres.
  // Si una foto no existe, simplemente no aparece. Si no hay ninguna, se salta esta parte.
  fotos: [
    { archivo: "fotos/foto1.jpg", texto: "Nosotros 🩷" },
    { archivo: "fotos/foto2.jpg", texto: "Mi lugar favorito" },
    { archivo: "fotos/foto3.jpg", texto: "Mi Mandarina 🍊" },
    { archivo: "fotos/foto4.jpg", texto: "Primer mes 🩷" },
  ],

  // El video del baile (se repite solo, sin sonido)
  baile: {
    titulo: "Sí sí, tu FiveM, tu FiveM, tu FiveM…<br><small>jajaja, loviu my lof</small>",
    texto: "Ahora en tu FiveM… pronto, cuando nos veamos, bailaremos de verdad 🩷",
  },

  // La carta. Cada línea entre comillas es un párrafo.
  carta: [
    "Mi Mandarina:",
    "Hoy cumplimos nuestro primer mes oficial, aunque contigo siento que llevamos mucho más, por todo este tiempo que has estado en mi vida. Y quién diría que lo más bonito que me ha pasado iba a llegar así, sin buscarlo.",
    "Todavía no nos hemos visto y aun así te siento más cerca que a nadie. Nuestras llamadas y las noches que nos quedamos dormidos juntos se volvieron lo mejor de mis días.",
    "Sé que al principio no fui fácil. Un día estaba y al otro no, porque tenía miedo y siempre terminaba alejándome. Por eso te dediqué Mar Azul: era mi forma de decirte lo que no me salía decir. Y aun así tuviste paciencia conmigo.",
    "Tú rompiste esa frialdad. Con tu forma de quererme, tan atenta y tan cuidadora, me hiciste ver que no me ibas a hacer daño y que podía volver a confiar. Me devolviste la esperanza de intentarlo una vez más, y esta vez lo hago sin miedo.",
    "Sé que antes no te cuidaron como merecías. Yo no te voy a fallar, mi amor. Quiero ser para ti lo que Gwan-sik fue para Ae-sun: alguien que te elija todos los días, pase lo que pase.",
    "Nuestro encuentro se tuvo que mover un poquito, pero va a llegar. Y cuando por fin te abrace, estas flores te las voy a dar de verdad.",
    "Feliz primer mes, mi amor. Gracias por elegirme y por quedarte.",
  ],

  // La palabra que cierra la carta, en grande
  cartaCierre: "Rohayhu 🩷",

  // La pregunta final
  pregunta: "¿Quieres seguir compartiendo mandarinas conmigo?",
  final: "Sabía que dirías que sí 🍊🩷",
};
