/** Categorías y logros base del álbum */
export const CATS=[
 {id:'personajes',name:'Personajes',emoji:'🧑‍🤝‍🧑',ach:[
   {id:'pelada',name:'La Pelada',emoji:'🧑‍🦲',unit:'pelados distintos',t:[5,10,20]},
   {id:'vikingo',name:'Vikingo Friend',emoji:'🧔',unit:'barbudos épicos',t:[5,10,20]},
   {id:'bigoton',name:'Bigotón',emoji:'👨',unit:'bigotes legendarios',t:[3,6,12]},
   {id:'pelirrojo',name:'Pelirrojo Salvaje',emoji:'🦰',unit:'pelirrojos',t:[3,6,10]},
   {id:'altisimo',name:'Altísimo',emoji:'🦒',unit:'personas de +1,90 m',t:[2,4,6]},
   {id:'gemelos',name:'Visión Doble',emoji:'👯',unit:'pares de gemelos',t:[1,2,3]},
   {id:'sombrero',name:'Cabeza con Estilo',emoji:'🎩',unit:'sombreros únicos',t:[3,6,12]},
 ]},
 {id:'comilon',name:'Comilón',emoji:'🍔',ach:[
   {id:'golozo',name:'Golozo',emoji:'🍟',unit:'locales de comida distintos',t:[5,10,20]},
   {id:'chori',name:'Comida Callejera',emoji:'🌭',unit:'puestos de comida callejera distintos (chori, hot dog, taco, kebab...)',t:[3,6,12]},
   {id:'heladero',name:'Heladero',emoji:'🍦',unit:'heladerías distintas',t:[3,6,12]},
   {id:'cafe',name:'Café del Día',emoji:'☕',unit:'cafeterías diferentes',t:[3,7,15]},
   {id:'pizza',name:'Pizzero',emoji:'🍕',unit:'pizzerías distintas',t:[3,6,12]},
   {id:'empanada',name:'Bocados de Masa',emoji:'🥟',unit:'bocados rellenos distintos (empanada, dumpling, samosa...)',t:[5,10,20]},
   {id:'picante',name:'Boca de Fuego',emoji:'🌶️',unit:'comidas picantes brutales',t:[1,3,5]},
 ]},
 {id:'buenostiempos',name:'Buenos Tiempos',emoji:'🎢',ach:[
   {id:'montania',name:'Vuelta y Vuelta',emoji:'🎢',unit:'parques, ferias o kermeses con juegos',t:[3,5,10]},
   {id:'bowling',name:'Bowling Night',emoji:'🎳',unit:'partidas de bowling',t:[1,3,6]},
   {id:'karaoke',name:'Karaoke King',emoji:'🎤',unit:'noches de karaoke',t:[1,3,5]},
   {id:'escape',name:'Escapista',emoji:'🗝️',unit:'escape rooms resueltos',t:[1,3,5]},
   {id:'pool',name:'Pool Shark',emoji:'🎱',unit:'partidas de pool ganadas',t:[1,3,6]},
   {id:'arcade',name:'Modo Arcade',emoji:'🕹️',unit:'fichines o arcades distintos',t:[1,3,6]},
   {id:'fiesta',name:'Modo Fiesta',emoji:'🥳',unit:'fiestas temáticas o disfraces',t:[1,3,6]},
 ]},
 {id:'naturaleza',name:'Naturaleza',emoji:'🌿',ach:[
   {id:'amanecer',name:'Madrugador',emoji:'🌅',unit:'amaneceres',t:[1,3,7]},
   {id:'atardecer',name:'Atardecer Mágico',emoji:'🌇',unit:'atardeceres de película',t:[1,5,12]},
   {id:'estrellas',name:'Cielo Estrellado',emoji:'🌌',unit:'cielos estrellados',t:[1,3,5]},
   {id:'lluvia',name:'Bajo la Lluvia',emoji:'🌧️',unit:'fotos bajo la lluvia',t:[1,3,5]},
   {id:'cascada',name:'Cazacascadas',emoji:'💧',unit:'cascadas distintas',t:[1,3,6]},
   {id:'arcoiris',name:'Tras el Arcoíris',emoji:'🌈',unit:'arcoíris',t:[1,2,3]},
   {id:'bosque',name:'Pulmón Verde',emoji:'🌲',unit:'bosques distintos',t:[1,3,6]},
 ]},
 {id:'cumbres',name:'Cumbres',emoji:'⛰️',ach:[
   {id:'cima',name:'A la Cima',emoji:'🏔️',unit:'cumbres conquistadas',t:[1,3,6]},
   {id:'mirador',name:'Mirador',emoji:'🔭',unit:'miradores con vista épica',t:[1,3,7]},
   {id:'sendero',name:'Andariego',emoji:'🥾',unit:'senderos recorridos',t:[1,3,7]},
   {id:'acampe',name:'Carpa al Hombro',emoji:'⛺',unit:'acampes al aire libre',t:[1,3,6]},
   {id:'escalada',name:'Modo Spider',emoji:'🧗',unit:'paredes de escalada',t:[1,2,4]},
   {id:'gruta',name:'Espeleólogo',emoji:'🕳️',unit:'cuevas o grutas',t:[1,2,4]},
   {id:'panoramica',name:'Vista de Pájaro',emoji:'🚁',unit:'panorámicas desde altura',t:[1,3,6]},
 ]},
 {id:'animales',name:'Animales',emoji:'🐾',ach:[
   {id:'gatuno',name:'Gatuno',emoji:'🐱',unit:'gatos callejeros distintos',t:[5,10,20]},
   {id:'perruno',name:'Perruno',emoji:'🐶',unit:'perros distintos',t:[5,10,20]},
   {id:'aves',name:'Pajarólogo',emoji:'🦜',unit:'aves distintas',t:[5,10,20]},
   {id:'granjero',name:'Granjero',emoji:'🐄',unit:'animales de granja',t:[3,6,10]},
   {id:'salvaje',name:'Modo Safari',emoji:'🦊',unit:'animales salvajes en libertad',t:[1,3,6]},
   {id:'bicho',name:'Bichólogo',emoji:'🐞',unit:'insectos curiosos',t:[3,6,12]},
   {id:'acuatico',name:'Mundo Marino',emoji:'🐠',unit:'animales acuáticos',t:[1,3,6]},
 ]},
 {id:'viajero',name:'Viajero',emoji:'🧳',ach:[
   {id:'provincias',name:'Provinciano',emoji:'🗺️',unit:'provincias visitadas',t:[3,8,16,24],place:'prov'},
   {id:'frontera',name:'Sin Fronteras',emoji:'🛂',unit:'países visitados',t:[1,3,7,15],place:'pais'},
   {id:'cartel',name:'Bienvenido a...',emoji:'🪧',unit:'carteles de bienvenida de pueblos',t:[3,6,12]},
   {id:'ruta',name:'Ruta Mítica',emoji:'🛣️',unit:'rutas legendarias',t:[1,3,6]},
   {id:'pueblo',name:'Pueblo con Encanto',emoji:'🏘️',unit:'pueblos pintorescos',t:[3,6,12]},
   {id:'aeropuerto',name:'Despegue',emoji:'✈️',unit:'aeropuertos',t:[1,3,6]},
   {id:'terminal',name:'Trotamundos',emoji:'🚌',unit:'terminales o estaciones',t:[1,3,7]},
 ]},
 {id:'urbano',name:'Urbano',emoji:'🏙️',ach:[
   {id:'grafiti',name:'Grafiti Hunter',emoji:'🎨',unit:'murales o grafitis distintos',t:[5,10,20]},
   {id:'estatua',name:'Monumental',emoji:'🗿',unit:'monumentos o estatuas',t:[3,6,12]},
   {id:'puente',name:'Puentero',emoji:'🌉',unit:'puentes distintos',t:[3,6,10]},
   {id:'plaza',name:'De Plaza en Plaza',emoji:'🌳',unit:'plazas distintas',t:[3,6,12]},
   {id:'rascacielos',name:'Mirá Arriba',emoji:'🏢',unit:'edificios imponentes',t:[3,6,12]},
   {id:'feria',name:'Feriante',emoji:'🛍️',unit:'ferias recorridas',t:[1,3,6]},
   {id:'transporte',name:'Pasajero Raro',emoji:'🚋',unit:'transportes poco comunes',t:[1,3,6]},
 ]},
 {id:'raro',name:'Gourmet Raro',emoji:'😋',ach:[
   {id:'rara',name:'Paladar Valiente',emoji:'🍢',unit:'comidas raras que nunca probaste',t:[1,3,7]},
   {id:'insectof',name:'Bichero',emoji:'🦗',unit:'insectos comestibles',t:[1,2,3]},
   {id:'exotica',name:'Fruta Exótica',emoji:'🥭',unit:'frutas desconocidas',t:[1,3,7]},
   {id:'fusion',name:'Choque de Sabores',emoji:'🍣',unit:'platos de otra cultura',t:[1,3,7]},
   {id:'extremo',name:'Desafío Extremo',emoji:'🥵',unit:'desafíos de comida (XL, picante...)',t:[1,2,4]},
   {id:'tragoraro',name:'Trago Raro',emoji:'🍹',unit:'bebidas exóticas',t:[1,3,6]},
   {id:'postreloco',name:'Postre Loco',emoji:'🍧',unit:'postres extravagantes',t:[1,3,6]},
 ]},
 {id:'musica',name:'Música',emoji:'🎵',ach:[
   {id:'recital',name:'Recital',emoji:'🎸',unit:'shows en vivo',t:[1,3,7]},
   {id:'festival',name:'Festivalero',emoji:'🎪',unit:'festivales',t:[1,2,5]},
   {id:'vinilo',name:'Coleccionista',emoji:'💿',unit:'vinilos conseguidos',t:[1,3,6]},
   {id:'callejero',name:'Música Callejera',emoji:'🎷',unit:'músicos callejeros distintos',t:[1,3,6]},
   {id:'instrumento',name:'Manos Musicales',emoji:'🎹',unit:'instrumentos que probaste',t:[1,3,5]},
   {id:'jam',name:'Jam Session',emoji:'🥁',unit:'jams o peñas',t:[1,2,4]},
   {id:'cantar',name:'Voz de Oro',emoji:'🎙️',unit:'canciones cantadas en público',t:[1,3,6]},
 ]},
 {id:'deporte',name:'Deportivo',emoji:'🏟️',ach:[
   {id:'cancha',name:'Hincha',emoji:'⚽',unit:'partidos en cancha',t:[1,3,6]},
   {id:'corrida',name:'Maratonista',emoji:'🏃',unit:'corridas completadas',t:[1,3,6]},
   {id:'nuevo',name:'Polideportivo',emoji:'🏓',unit:'deportes nuevos probados',t:[1,3,7]},
   {id:'bici',name:'Pedalero',emoji:'🚴',unit:'rutas en bici',t:[1,3,6]},
   {id:'tabla',name:'Sobre la Tabla',emoji:'🛹',unit:'deportes con tabla (skate, surf...)',t:[1,2,4]},
   {id:'gym',name:'Fierrero',emoji:'💪',unit:'semanas seguidas entrenando',t:[1,4,12]},
   {id:'pileta',name:'Un Chapuzón',emoji:'🏊',unit:'lugares donde te diste un chapuzón (mar, río, lago, pile...)',t:[1,3,6]},
 ]},
 {id:'agua',name:'Acuático',emoji:'🌊',ach:[
   {id:'mar',name:'Al Mar',emoji:'🌊',unit:'mares u océanos distintos',t:[1,3,5]},
   {id:'rio',name:'Río Cristalino',emoji:'🏞️',unit:'ríos distintos',t:[1,3,7]},
   {id:'lago',name:'Lago de Montaña',emoji:'🛶',unit:'lagos o lagunas',t:[1,3,7]},
   {id:'termas',name:'Aguas Termales',emoji:'♨️',unit:'termas',t:[1,2,4]},
   {id:'barco',name:'Marinero',emoji:'⛵',unit:'paseos en barco',t:[1,3,6]},
   {id:'buceo',name:'Bajo el Agua',emoji:'🤿',unit:'inmersiones (snorkel o buceo)',t:[1,2,4]},
   {id:'cascadabanio',name:'Salto de Agua',emoji:'🚿',unit:'baños bajo cascada',t:[1,2,4]},
 ]},
 {id:'social',name:'Social',emoji:'🤝',ach:[
   {id:'conocer',name:'Match de Almas',emoji:'🫂',unit:'personas nuevas que conociste',t:[5,10,20]},
   {id:'mesa',name:'Mesa Larga',emoji:'🍻',unit:'juntas de +10 personas',t:[1,3,6]},
   {id:'brindis',name:'Brindis',emoji:'🥂',unit:'brindis épicos',t:[1,5,12]},
   {id:'reencuentro',name:'Reencuentro',emoji:'🥹',unit:'reencuentros tras años',t:[1,2,4]},
   {id:'baile',name:'Pista de Baile',emoji:'💃',unit:'noches de baile',t:[1,3,7]},
   {id:'viajegrupo',name:'En Banda',emoji:'🚐',unit:'viajes con amigos',t:[1,3,6]},
   {id:'cumple',name:'Soplá las Velitas',emoji:'🎉',unit:'cumpleaños festejados',t:[1,3,7]},
 ]},
 {id:'creativo',name:'Creativo',emoji:'🎨',ach:[
   {id:'obra',name:'Artista',emoji:'🖌️',unit:'obras creadas (dibujo, pintura...)',t:[1,3,7]},
   {id:'cocinar',name:'Chef Casero',emoji:'👨‍🍳',unit:'recetas hechas desde cero',t:[1,5,12]},
   {id:'diy',name:'Hágalo Usted Mismo',emoji:'🔧',unit:'cosas que construiste o reparaste',t:[1,3,7]},
   {id:'fotoart',name:'Ojo Fotográfico',emoji:'📷',unit:'fotos artísticas tuyas',t:[3,7,15]},
   {id:'escribir',name:'Pluma',emoji:'✍️',unit:'textos o poemas escritos',t:[1,3,7]},
   {id:'componer',name:'Compositor',emoji:'🎼',unit:'canciones o melodías creadas',t:[1,2,5]},
   {id:'huerta',name:'Mano Verde',emoji:'🪴',unit:'plantas que cultivaste',t:[1,3,7]},
 ]},
 {id:'nocturno',name:'Nocturno',emoji:'🌙',ach:[
   {id:'trasnoche',name:'Trasnoche',emoji:'🌃',unit:'amaneceres después de salir',t:[1,3,6]},
   {id:'fogata',name:'Fogón',emoji:'🔥',unit:'fogatas con amigos',t:[1,3,6]},
   {id:'luna',name:'Lunática',emoji:'🌕',unit:'lunas llenas fotografiadas',t:[1,3,7]},
   {id:'noche',name:'Vida Nocturna',emoji:'🌙',unit:'salidas nocturnas distintas',t:[1,5,12]},
   {id:'luces',name:'Ciudad de Luces',emoji:'🏙️',unit:'paisajes urbanos de noche',t:[1,3,7]},
   {id:'cielo',name:'Caza Estrellas',emoji:'☄️',unit:'fenómenos del cielo (cometas, lluvias...)',t:[1,2,3]},
   {id:'caminata',name:'Aventura Nocturna',emoji:'🔦',unit:'caminatas nocturnas',t:[1,3,6]},
 ]},
 {id:'coleccion',name:'Coleccionista',emoji:'🧲',ach:[
   {id:'imanes',name:'Imán del Mundo',emoji:'🧲',unit:'imanes de distintos lugares',t:[5,10,20]},
   {id:'monedas',name:'Cambista',emoji:'🪙',unit:'monedas distintas',t:[5,10,20]},
   {id:'postales',name:'Postalero',emoji:'✉️',unit:'postales',t:[3,6,12]},
   {id:'llaveros',name:'Llavero',emoji:'🔑',unit:'llaveros de viaje',t:[3,6,12]},
   {id:'entradas',name:'Ticketero',emoji:'🎟️',unit:'entradas guardadas',t:[3,7,15]},
   {id:'banderas',name:'Banderas',emoji:'🚩',unit:'banderas distintas fotografiadas',t:[3,6,12]},
   {id:'souvenir',name:'Souvenirólogo',emoji:'📜',unit:'souvenirs de viaje',t:[1,3,7]},
 ]},
 {id:'adrenalina',name:'Adrenalina',emoji:'😱',ach:[
   {id:'altura',name:'Sin Miedo',emoji:'🪂',unit:'saltos o tirolesas',t:[1,2,4]},
   {id:'velocidad',name:'Velocista',emoji:'🏎️',unit:'carreras de go-karts',t:[1,3,6]},
   {id:'miedo',name:'Valiente',emoji:'😨',unit:'miedos vencidos',t:[1,3,7]},
   {id:'loopings',name:'Loopings',emoji:'🎢',unit:'montañas rusas extremas',t:[1,3,6]},
   {id:'rapel',name:'Al Vacío',emoji:'🧗',unit:'rapel o tirolesas largas',t:[1,2,4]},
   {id:'rafting',name:'Aguas Bravas',emoji:'🛶',unit:'rápidos de río',t:[1,2,4]},
   {id:'caidalibre',name:'Caída Libre',emoji:'🪂',unit:'saltos extremos',t:[1,2,3]},
 ]},
 {id:'estaciones',name:'Estaciones',emoji:'🍂',ach:[
   {id:'otonio',name:'Otoño',emoji:'🍂',unit:'fotos otoñales',t:[1,3,5]},
   {id:'nieve',name:'Nevado',emoji:'❄️',unit:'días de nieve',t:[1,3,5]},
   {id:'verano',name:'Verano Pleno',emoji:'🏖️',unit:'días de playa o pile',t:[1,5,12]},
   {id:'flor',name:'Florecer',emoji:'🌸',unit:'campos o jardines florecidos',t:[1,3,6]},
   {id:'tormenta',name:'Cazatormentas',emoji:'⛈️',unit:'tormentas espectaculares',t:[1,2,4]},
   {id:'niebla',name:'Entre la Niebla',emoji:'🌫️',unit:'paisajes con niebla',t:[1,2,4]},
   {id:'hielo',name:'Congelado',emoji:'🧊',unit:'hielo o escarcha',t:[1,2,4]},
 ]},
 {id:'curioso',name:'Curiosidades',emoji:'🔍',ach:[
   {id:'gigante',name:'Cosa Gigante',emoji:'🦕',unit:'cosas absurdamente grandes',t:[1,3,7]},
   {id:'puertas',name:'Puertólogo',emoji:'🚪',unit:'puertas hermosas',t:[3,6,12]},
   {id:'reloj',name:'Relojero',emoji:'🕰️',unit:'relojes antiguos o de torre',t:[1,3,6]},
   {id:'cartelroto',name:'Cartel con Error',emoji:'🔤',unit:'carteles con errores graciosos',t:[3,6,12]},
   {id:'rareza',name:'Qué Raro',emoji:'🤨',unit:'cosas rarísimas que viste',t:[1,5,12]},
   {id:'simetria',name:'Ojo Simétrico',emoji:'🔳',unit:'fotos perfectamente simétricas',t:[1,3,7]},
   {id:'detalle',name:'Detective Urbano',emoji:'🔎',unit:'placas o detalles ocultos',t:[3,6,12]},
 ]},
 {id:'dulce',name:'Dulces',emoji:'🍩',ach:[
   {id:'alfajor',name:'Dulce Icónico',emoji:'🍪',unit:'dulces o galletas típicas distintas (alfajor, macaron, cookie...)',t:[5,10,20]},
   {id:'torta',name:'Tortero',emoji:'🎂',unit:'tortas épicas',t:[1,3,6]},
   {id:'regional',name:'Dulce Regional',emoji:'🍯',unit:'dulces típicos de regiones',t:[3,6,12]},
   {id:'chocolate',name:'Chocoadicto',emoji:'🍫',unit:'chocolates artesanales',t:[3,6,12]},
   {id:'factura',name:'De Panadería',emoji:'🥐',unit:'bollería o panes dulces distintos (factura, croissant, donut...)',t:[5,10,20]},
   {id:'helado2',name:'Goloso Pro',emoji:'🧁',unit:'postres de cafetería distintos',t:[3,7,15]},
   {id:'churros',name:'Churrómetro',emoji:'🍩',unit:'churros o frituras dulces',t:[1,3,7]},
 ]},
 {id:'afectos',name:'Afectos',emoji:'❤️',ach:[
   {id:'mascota',name:'Mi Compañero',emoji:'🐕',unit:'fotos con tu mascota',t:[1,5,15]},
   {id:'infancia',name:'Amigo de Siempre',emoji:'👬',unit:'amigos de la infancia reencontrados',t:[1,3,6]},
   {id:'equipo',name:'La Banda',emoji:'👨‍👩‍👧‍👦',unit:'fotos con tu grupo de siempre',t:[1,5,12]},
   {id:'familia',name:'Raíces',emoji:'🌳',unit:'fotos con la familia',t:[1,5,15]},
   {id:'abuelos',name:'Tesoro',emoji:'👵',unit:'momentos con los abuelos',t:[1,3,7]},
   {id:'carta',name:'Palabras al Corazón',emoji:'💌',unit:'cartas o mensajes lindos',t:[1,3,6]},
   {id:'abrazo',name:'Abrazo del Alma',emoji:'🤗',unit:'abrazos importantes',t:[1,5,12]},
 ]},
 {id:'local',name:'Sabor Local',emoji:'🌶️',dynamic:true,ach:[]},
 {id:'verificados',name:'Verificados ✔',emoji:'📊',ach:[
   {id:'sp_plays',name:'Maratón de Audio',emoji:'🎧',data:'spotify',stat:'plays',unit:'reproducciones reales (Spotify)',t:[1000,5000,20000]},
   {id:'sp_hours',name:'Horas de Música',emoji:'⏱️',data:'spotify',stat:'hours',unit:'horas escuchadas (Spotify)',t:[100,500,2000]},
   {id:'sp_track',name:'Himno Personal',emoji:'🔁',data:'spotify',stat:'track',unit:'veces que repetiste tu canción top',t:[50,150,500]},
   {id:'sp_fan',name:'Súper Fan',emoji:'⭐',data:'spotify',stat:'fan',unit:'reproducciones de tu banda #1',t:[200,1000,3000]},
   {id:'sp_artists',name:'Oído Curioso',emoji:'🌐',data:'spotify',stat:'artists',unit:'artistas distintos escuchados',t:[100,500,1500]},
 ]},
 {id:'epicas',name:'Misiones Épicas',emoji:'👑',ach:[
   {id:'fotoanio',name:'Foto del Año',emoji:'📸',unit:'fotos memorables del año',t:[1,3,5]},
   {id:'m_cazador',name:'Cazador de Logros',emoji:'🎯',meta:true,t:[10],unit:'logros completados en total'},
   {id:'m_imparable',name:'Imparable',emoji:'🚀',meta:true,t:[25],unit:'logros completados en total'},
   {id:'m_leyenda',name:'Leyenda Viva',emoji:'🏆',meta:true,t:[50],unit:'logros completados en total'},
   {id:'m_mito',name:'Mito Andante',emoji:'👑',meta:true,t:[100],unit:'logros completados en total'},
   {id:'m_total',name:'Coleccionista Total',emoji:'🗃️',meta:true,t:[200],unit:'logros completados en total'},
   {id:'m_dios',name:'Dios de los Logros',emoji:'🌟',meta:true,t:[350],unit:'logros completados en total'},
 ]},
];

export const TN=['Bronce','Plata','Oro','Platino','Leyenda'];
export const TITLES=[[0,'Novato'],[10,'Curioso'],[25,'Explorador'],[50,'Aventurero'],[90,'Trotamundos'],[140,'Cazador de Logros'],[210,'Maestro'],[320,'Leyenda Viva']];

/* Provincias argentinas (24) — nombres canónicos para mostrar y para matchear con el GPS */
export const PROVINCIAS=['Buenos Aires','CABA','Catamarca','Chaco','Chubut','Córdoba','Corrientes','Entre Ríos','Formosa','Jujuy','La Pampa','La Rioja','Mendoza','Misiones','Neuquén','Río Negro','Salta','San Juan','San Luis','Santa Cruz','Santa Fe','Santiago del Estero','Tierra del Fuego','Tucumán'];
export const PAISES_COMUNES=['Argentina','Brasil','Chile','Uruguay','Paraguay','Bolivia','Perú','Colombia','Ecuador','Venezuela','México','Estados Unidos','Canadá','España','Italia','Francia','Portugal','Alemania','Reino Unido','Países Bajos','Suiza','Grecia','Croacia','Marruecos','Egipto','Sudáfrica','Japón','China','Tailandia','India','Australia','Nueva Zelanda'];


export const BASE = {};
export const TIERS = {};
export let TOTAL = 0;

let LOCAL_BASE_IDS = [];
let LOCAL_TIER_IDS = [];

export function buildStaticTiers() {
  Object.keys(BASE).forEach((k) => delete BASE[k]);
  Object.keys(TIERS).forEach((k) => {
    if (!LOCAL_TIER_IDS.includes(k)) delete TIERS[k];
  });
  CATS.forEach((c) =>
    c.ach.forEach((a) => {
      BASE[a.id] = { ...a, catId: c.id, catName: c.name };
      a.t.forEach((target, i) => {
        const id = a.id + '#' + i;
        TIERS[id] = {
          id,
          baseId: a.id,
          idx: i,
          target,
          name: a.name,
          emoji: a.emoji,
          unit: a.unit,
          catId: c.id,
          catName: c.name,
          meta: !!a.meta,
          data: a.data || null,
          stat: a.stat || null,
          place: a.place || null,
          tiers: a.t,
        };
      });
    })
  );
  TOTAL = computeTotal();
}

export function computeTotal() {
  let n = 0;
  for (const id in TIERS) {
    if (!TIERS[id].meta) n++;
  }
  return n;
}

export function achOf(c, meta) {
  return c.dynamic && meta?.localPack?.items?.length ? meta.localPack.items : c.ach;
}

export function rebuildDynamic(meta) {
  LOCAL_TIER_IDS.forEach((id) => delete TIERS[id]);
  LOCAL_BASE_IDS.forEach((id) => delete BASE[id]);
  LOCAL_BASE_IDS = [];
  LOCAL_TIER_IDS = [];
  const items = meta?.localPack?.items || [];
  items.forEach((a) => {
    BASE[a.id] = { ...a, catId: 'local', catName: 'Sabor Local' };
    LOCAL_BASE_IDS.push(a.id);
    a.t.forEach((target, i) => {
      const id = a.id + '#' + i;
      TIERS[id] = {
        id,
        baseId: a.id,
        idx: i,
        target,
        name: a.name,
        emoji: a.emoji,
        unit: a.unit,
        catId: 'local',
        catName: 'Sabor Local',
        meta: false,
        data: null,
        stat: null,
        place: null,
        tiers: a.t,
      };
      LOCAL_TIER_IDS.push(id);
    });
  });
  TOTAL = computeTotal();
}

buildStaticTiers();
