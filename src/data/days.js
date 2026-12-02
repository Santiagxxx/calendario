// Configuración fácil de personalizar para tu pareja y las 24 sorpresas.
// Distribución por tipo:
// - 'letter' (Texto / carta corta): días 1, 5, 9, 13, 17, 21
// - 'photo'  (Foto + texto):        días 2, 6, 10, 14, 18, 22
// - 'media'  (Canción / video):     días 3, 7, 11, 15, 19, 23
// - 'coupon' (Vale / plan de cita): días 4, 8, 12, 16, 20
// - 'finale' (Gran sorpresa final): día 24

export const ADVENT_CONFIG = {
  targetYear: 2026,
  coupleTitle: 'Nuestro Calendario de Adviento',
  doorSubtitle: '24 días de pequeños detalles hechos con amor',
  doorPlaque: 'Para la mujer de mi vida',
  doorCta: 'Toca la puerta para entrar',
  boardGreeting: 'Cada casilla guarda un pedacito de nosotros',
}

// Diseño en mosaico para 24 espacios (total = 36 celdas en rejilla de 6 columnas)
const TILE_LAYOUT = [
  { size: 'wide', color: 'crimson' },     // 1
  { size: 'normal', color: 'pine' },      // 2
  { size: 'tall', color: 'rose' },        // 3
  { size: 'wide', color: 'gold' },        // 4
  { size: 'normal', color: 'cream' },     // 5
  { size: 'wide', color: 'plum' },        // 6
  { size: 'tall', color: 'crimson' },     // 7
  { size: 'normal', color: 'pine' },      // 8
  { size: 'tall', color: 'gold' },        // 9
  { size: 'normal', color: 'rose' },      // 10
  { size: 'wide', color: 'pine' },        // 11
  { size: 'normal', color: 'cream' },     // 12
  { size: 'wide', color: 'rose' },        // 13
  { size: 'normal', color: 'plum' },      // 14
  { size: 'normal', color: 'gold' },      // 15
  { size: 'normal', color: 'crimson' },   // 16
  { size: 'normal', color: 'pine' },      // 17
  { size: 'tall', color: 'cream' },       // 18
  { size: 'normal', color: 'plum' },      // 19
  { size: 'normal', color: 'rose' },      // 20
  { size: 'normal', color: 'gold' },      // 21
  { size: 'normal', color: 'crimson' },   // 22
  { size: 'normal', color: 'pine' },      // 23
  { size: 'featured', color: 'crimson' }, // 24
]

// Contenido por día: edita libremente títulos, mensajes, links de canciones y vales.
// Las fotos de los días 2, 6, 10, 14, 18 y 22 ya están cargadas en public/fotos/.
const DAY_CONTENT = {
  1: {
    type: 'letter',
    tag: 'Carta de bienvenida',
    motif: 'envelope',
    title: 'Empieza nuestro diciembre',
    message:
      'Quise hacer este detalle para que sepas cada dia lo mucho que te amo mi amor, y mas que habran dias que no nos podremos ver, quiero que me sientas cada dia que abras las puertas mi cielo, eres la mujer de mi vida y la mujer con la que quiero compartir el resto de mis dias.',
  },
  2: {
    type: 'photo',
    tag: 'Foto y recuerdo',
    motif: 'heart',
    title: 'Bajo la luna contigo',
    photoUrl: '/fotos/dia-02.jpg',
    photoCaption: 'Nosotros ♥',
    message:
      'Esta foto para mi es hermosa, me encanta ver nuestro amor bajo la luz de las estrellas y la luna, me encanta cada momento contigo, y cada sentimiento que produces en mi cuerpo.',
  },
  3: {
    type: 'media',
    tag: 'Canción para ti',
    motif: 'music',
    title: 'Una canción que me recuerda a ti',
    mediaTitle: 'Llévame en un Beso',
    mediaUrl: 'https://youtu.be/iD35bZgV0mY',
    message:
      'Esta cancion me recuerda a lo que siento cada que me das un beso, que lo unico que quiero es irme muy lejos  a tu lado, en un beso por la eternidad yyyy hoy nos vemos espero jajaja, esto sera acompañado de un detalle fisico jejej.',
  },
  4: {
    type: 'coupon',
    tag: 'Vale romántico',
    motif: 'gift',
    title: 'Noche de película y abrazos',
    couponCode: 'VALE #01 · CINE EN CASA',
    couponNote: 'Incluye cobija, cosas ricas de comer y cero distracciones.',
    message:
      'Este vale te da derecho a elegir la película navideña (o la que quieras) mientras yo preparo algo rico para compartir, (cuando podamos claro jajaja).',
  },
  5: {
    type: 'letter',
    tag: 'Nota de amor',
    motif: 'envelope',
    title: 'Todo lo que amo de ti',
    message:
      'Me encanta estar contigo cada dia de mi vida, me encantan tus ojos, tu sonrisa, tu forma de ser, la mujer tan guerrera, maravillosa y amorosa que eres conmigo, por darme el impulso diario que necesito mamor, eres la mejor.',
  },
  6: {
    type: 'photo',
    tag: 'Foto y recuerdo',
    motif: 'heart',
    title: 'Un beso',
    photoUrl: '/fotos/dia-06.jpg',
    photoCaption: 'Pequeños momentos grandes ♥',
    message:
      'jejeje Me encanta cada minimo detalle que me das, como los legitos, armarlos y pasar el tiempo juntos, de mis planes favoritos jejeje',
    
  },
  7: {
    type: 'media',
    tag: 'Audio o video especial',
    motif: 'music',
    title: 'Un sonido nuestro',
    mediaTitle: 'Tu eres mi BAILE INoLVIDABLE',
    mediaUrl: 'https://youtu.be/JseJETvMtHY',
    message:
      'Eres tu mi baile inolvidable, la mujer que me hace querer darlo todo en la vida, te amo con mi alma y mi corazon.',
  },
  8: {
    type: 'coupon',
    tag: 'Vale de cita',
    motif: 'gift',
    title: 'Cita para ver luces navideñas',
    couponCode: 'VALE #02 · PASEO DE DICIEMBRE',
    couponNote: 'Válido cualquier tarde o noche libre de diciembre.',
    message:
      'Este cupon es valido para ir a ver luces mi amoor, tomar algo rico y disfrutar.',
    
  },
  9: {
    type: 'letter',
    tag: 'Carta corta',
    motif: 'envelope',
    title: 'Gracias por este año',
    message:
      'Mi amor, este espacio es para agradecerte todo lo vivido este año mi amor, por lo momentos hermosos que pasamos juntos, comoo ttambien los no muy buenos porque tambien me ayudaron y me ensañeron a ser mejor para ti, para ambos mi amor, gracias por todo este año mi niña hermosa.',
  },
  10: {
    type: 'photo',
    tag: 'Foto y recuerdo',
    motif: 'heart',
    title: 'Caritas y risas juntos',
    photoUrl: '/fotos/dia-10.jpg',
    photoCaption: 'Mi sonrisa favorita ♥',
    message:
      'Tu sonrisa mi amor, es lo unico que necesito para seguir dia a dia mi amor, porque es una sonrisa que veo y simplemente me dan ganas de verla mil veces mas, una sonrisa que me enamora cada vez mas, eres simplemente hermosa mi amor.',
  },
  11: {
    type: 'media',
    tag: 'Canción para ti',
    motif: 'music',
    title: 'Para escuchar pensando en mí',
    mediaTitle: 'Carita Linda',
    mediaUrl: 'https://youtu.be/DZYafGDq1W0',
    message:
      'Esta cancion me encanta, porque el dia que la escuche por primera vez que la escuche, estuviste en mi mente todo el tiempo, y se volvio de mis canciones favoritas',
  },
  12: {
    type: 'coupon',
    tag: 'Mitad de adviento',
    motif: 'gift',
    title: 'Masaje relajante jejejeje',
    couponCode: 'VALE #03 · RELAX TOTAL',
    couponNote: 'Sin fecha de vencimiento · Canjeable cuando quieras.',
    message:
      'Ya vamos a mitad de diciembre y hoy te toca consentimiento completo y no estres mi amorrrrr.',
  },
  13: {
    type: 'letter',
    tag: 'Nota de amor',
    motif: 'envelope',
    title: 'hace un año mi amor',
    message:
      'Hoy hace un año mi amor, tome la mejor decision de mi vida, decidi conocerte, y no me arrepiento de haberlo hecho ni un segundo, desde ese dia, solo he aprendido lo bello que llega a ser el amor, y lo bonito que es sentirse amado por una persona tan maravillosa como tu amor mio',
  },
  14: {
    type: 'photo',
    tag: 'Foto y recuerdo',
    motif: 'heart',
    title: 'Nuestros mini legos, y cumplimos mes jejeje',
    photoUrl: '/fotos/dia-14.jpg',
    photoCaption: 'Armando recuerdos pieza por pieza ♥',
    message:
      'Esta foto es mi hermosa, porque fue precisamente el dia que decidi arriesgarme y pedirte que fueras la mujer que acompañe mi vida por el resto de la misma mi amor, hoy se cumplen 10 MESESSSS mi amor, desde aquel dia amor, gracias por todo mi amor, por cada bello momento, y por todo lo hermoso vivido a tu lado mi amor, eres la mejor mi niña hermosa, felices 10 meses mi niña hemrosa.',
  },
  15: {
    type: 'media',
    tag: 'Canción para ti',
    motif: 'music',
    title: 'OTRAAAA CANCIONNN AKJSSDKAJSDK',
    mediaTitle: 'A Susurros Suaves',
    mediaUrl: 'https://youtu.be/PM32gFkEkkU',
    message:
      'Esta cancion desde siempre me encanto, pero desde que te conozco, le encontre un significado mas alla de solo escucharla, me encanta, por asi me encanta hablarte, a susurros suaves.',
  },
  16: {
    type: 'coupon',
    tag: 'Vale romántico',
    motif: 'gift',
    title: 'Tu comida o postre favorito',
    couponCode: 'VALE #04 · ANTOJO CUMPLIDO',
    couponNote: 'Tú eliges el lugar o la receta y yo me encargo jejejje.',
    message:
      'Hoy mandas tú en el menu mi amor, ya sea algo preparado por mi oooo algo que quieras comer mi amor.',
  },
  17: {
    type: 'letter',
    tag: 'Carta corta',
    motif: 'envelope',
    title: 'Lo que sueño contigo',
    message:
      'Mi amor, contigo quiero todo, hacer mi vida siempre a tu lado, que todo los logros que tenga sean a tu lado mi amor, que cada logro que tengamos sea juntos mi amor, contigo sueño todo mi amor, hasta lo mas minimo mi amor hermosa, eres la mujer con la que quiero todo mi amor.',
  },
  18: {
    type: 'photo',
    tag: 'Foto y recuerdo',
    motif: 'heart',
    title: 'De noche en la ciudad',
    photoUrl: '/fotos/dia-18.jpg',
    photoCaption: 'Mi lugar favorito eres tú ♥',
    message:
      'Me encanta tambien esta foto, porque fue de nuestras primeras salidas como novios, y fue algo tan sencillo que lo volvio especial , porque hay supe que sin importar la salida, seria maravillosa con tal de que tu estuvieras ahi a mi lado, te amo mucho mi niña.',
    
  },
  19: {
    type: 'media',
    tag: 'Canción para ti',
    motif: 'music',
    title: 'Nuestra cancion',
    mediaTitle: 'Eres',
    mediaUrl: 'https://youtu.be/6cjUGT6vcfU',
    message:
      'No hay palabras para describir esta cancion amor, simplemente es nuestra cancion.',
    
  },
  20: {
    type: 'coupon',
    tag: 'Vale sorpresa',
    motif: 'gift',
    title: 'Cita sorpresa organizada por mí',
    couponCode: 'VALE #05 · CITA SECRETA',
    couponNote: 'Solo te digo la hora el resto es sorpresa.',
    message:
      'Este cupon es valido para redimir una cita secretaaaa jejeje, no dire mas jejeje',
    
  },
  21: {
    type: 'letter',
    tag: 'Nota de amor',
    motif: 'envelope',
    title: 'Un abrazo en palabras',
    message:
      'Ya casi es 24 mi amor, ya casi se acaba el año y no se cuatnas veces haya podido verte desde que entre a trabajar, pero quiero que sepas que te pienso todo el tiempo mi amor, y que me das las fuerzas para seguir cada dia mi amor, me das el animo que muchas veces me falta amor, eres la mejor mi amor, y la distancia no es nada para nuestro hermoso amor y poderoso amor jeje, por cierto, que opinas de DOOM jejeje, para esta fecha ya la tuvimos que ver.',
    
  },
  22: {
    type: 'photo',
    tag: 'Foto y recuerdo',
    motif: 'heart',
    title: 'EL DIA jejeje',
    photoUrl: '/fotos/dia-22.jpg',
    photoCaption: 'Cada momento desde ese dia es maravilloso',
    message:
      'Me acuerdo que cuando estuve pensando que darte para ese dia, no lograba dar con el detalle indicado y especial para ese dia, sin embargo despues de una muuuuy larga busqueda, me di cuenta que mas que el detalle, es el sentimiento que podia trasmitir en el, por lo que me esforce en aqeulla carta, en demostrarte lo que quiera decirte, en lo que queria que supieras con aquel atardecer de fondo mi amor, ese dia, se quedo tatuado en mi corazon.',
    
      
  },
  23: {
    type: 'media',
    tag: 'Víspera de Nochebuena',
    motif: 'music',
    title: 'Última canción antes del 24',
    mediaTitle: 'La vuelta al mundo',
    mediaUrl: 'https://youtu.be/T_PNGq2gKpI',
    message:
      'Falta un dia para el 24, y con esta cancion, solo quiero decirte que daria la vuelta al mundo por ti mi amor, dejando todo mi amor y sin pensarlo dos veces.',
    
  },
  24: {
    type: 'finale',
    tag: 'SORPRESA FINAL',
    motif: 'star',
    title: '¡Feliz NAVIDADDDDDD, mi amor!',
    mediaTitle: 'Video recopilatorio o sorpresa especial (opcional)',
    mediaUrl: '',
    message:
      'FELIZ NAVIDADDDD AMORRRR, espero que hoy nos podamos ver o nos hayamos podido ver, espero te haya gustado este detalle que espero no sea el unico que te haya podido dar amor jeje, pero todo lo que te haya regalado habra sido con un gran amor mi amor, te amo con mi vida amor, que sean muchas navidades mas a tu lado, y que sea una navidad hermosa juntos mi amor, eres la mejor mi amor, y ya casi se acaba el año, no me arrepiento de nada, ni lo hare si se trata de ti amor, eres mi todo, mi navidad, mi amor, mi princesa y mi vida, TE AMO MI PAPITAAAAAAA .',
  },
}

export const ADVENT_DAYS = Array.from({ length: 24 }, (_, index) => {
  const day = index + 1
  const layout = TILE_LAYOUT[index]
  const content = DAY_CONTENT[day]
  return {
    day,
    size: layout.size,
    color: layout.color,
    ...content,
  }
})
