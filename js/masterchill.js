'use strict';

// ============================================================
//  MASTER-CHILL  —  Videojuego de Peleas 2D
//  Inspirado en el universo culinario de MasterChef Chile
//  Motor: Phaser 3  |  Versión 1.0
// ============================================================

(function () {

// ────────────────────────────────────────────
//  SECCIÓN 1 — CONFIGURACIÓN GLOBAL
// ────────────────────────────────────────────
const W = 1280, H = 720;
const GRAVITY = 1800;
const GROUND_Y = 620;
const STAGE_LEFT = 110, STAGE_RIGHT = W - 110;
const ROUND_TIME = 99;
const ROUNDS_TO_WIN = 2;
const FW = 320, FH = 300; // dimensiones de frame del sprite sheet real

// ────────────────────────────────────────────
//  SECCIÓN 2 — DATOS DE PERSONAJES
// ────────────────────────────────────────────
const CHARACTERS = [
  {
    id: 'don_hugo',
    name: 'Don Hugo',
    title: 'El Patriarca del Fuego',
    category: 'CONCURSANTE',
    portrait: 'assets/portraits/don_hugo.png',
    spriteSheet: 'assets/fighters/don_hugo_sheet.png',
    spriteReady: true,
    frameCount: 12,
    weapon: 'blowtorch',
    weaponName: 'Soplete Gastronómico',
    stats: { speed: 3, power: 5, defense: 4 },
    specialName: 'Llama Culinaria',
    quote: '¡En mi cocina mando yo!'
  },
  {
    id: 'kenny',
    name: 'Sebastián "Kenny"',
    title: 'El Rockero de la Cocina',
    category: 'CONCURSANTE',
    portrait: 'assets/portraits/kenny.png',
    spriteSheet: 'assets/fighters/kenny_sheet.png',
    spriteReady: true,
    frameCount: 8,
    weapon: 'guitar',
    weaponName: 'Guitarra Eléctrica',
    stats: { speed: 5, power: 3, defense: 3 },
    specialName: 'Riff Gourmet',
    quote: '¡Póngale rock and roll a esa cazuela!'
  },
  {
    id: 'cynthia',
    name: 'Cynthia',
    title: 'La Estratega del Sabor',
    category: 'CONCURSANTE',
    portrait: 'assets/portraits/cynthia.png',
    spriteSheet: 'assets/fighters/cynthia_sheet.png',
    spriteReady: true,
    frameCount: 8,
    weapon: 'rolling_pin',
    weaponName: 'Uslero Pesado',
    stats: { speed: 2, power: 5, defense: 5 },
    specialName: 'Amasado Implacable',
    quote: '¡Aquí no se improvisa, se ejecuta!'
  },
  {
    id: 'stana',
    name: 'Stana',
    title: 'La Ninja de los Cortes',
    category: 'CONCURSANTE',
    portrait: 'assets/portraits/stana.png',
    spriteSheet: 'assets/fighters/stana_sheet.png',
    spriteReady: true,
    frameCount: 8,
    weapon: 'knife',
    weaponName: 'Cuchillo Santoku',
    stats: { speed: 5, power: 4, defense: 2 },
    specialName: 'Juliana Relámpago',
    quote: '¡Corte preciso, sabor letal!'
  },
  {
    id: 'nattida',
    name: 'Nattida',
    title: 'El Volcán de Especias',
    category: 'CONCURSANTE',
    portrait: 'assets/portraits/nattida.png',
    spriteSheet: 'assets/fighters/nattida_sheet.png',
    spriteReady: true,
    frameCount: 8,
    weapon: 'frying_pan',
    weaponName: 'Wok en Llamas',
    stats: { speed: 3, power: 5, defense: 4 },
    specialName: 'Flambeado Extremo',
    quote: '¡Que arda la pasión por el sabor!'
  },
  {
    id: 'nicolas',
    name: 'Nicolás',
    title: 'El Asador Sonriente',
    category: 'CONCURSANTE',
    portrait: 'assets/portraits/nicolas.png',
    spriteSheet: 'assets/fighters/nicolas_sheet.png',
    spriteReady: true,
    frameCount: 8,
    weapon: 'spatula',
    weaponName: 'Espátula Parrillera',
    stats: { speed: 3, power: 4, defense: 5 },
    specialName: 'Vuelta y Vuelta',
    quote: '¡A punto y con mucho cariño!'
  },
  {
    id: 'ariel',
    name: 'Ariel',
    title: 'El Coloso del Batidor',
    category: 'CONCURSANTE',
    portrait: 'assets/portraits/ariel.png',
    spriteSheet: 'assets/fighters/ariel_sheet.png',
    spriteReady: true,
    frameCount: 8,
    weapon: 'whisk',
    weaponName: 'Batidor Gigante',
    stats: { speed: 2, power: 5, defense: 5 },
    specialName: 'Torbellino Merengue',
    quote: '¡Con este batidor te dejo a punto nieve!'
  },
  {
    id: 'felipe',
    name: 'Felipe',
    title: 'El Guerrero del Sartén',
    category: 'CONCURSANTE',
    portrait: 'assets/portraits/felipe.png',
    spriteSheet: 'assets/fighters/felipe_sheet.png',
    spriteReady: true,
    frameCount: 8,
    weapon: 'pan',
    weaponName: 'Sartén de Hierro',
    stats: { speed: 4, power: 4, defense: 4 },
    specialName: 'Sartenazo Ardiente',
    quote: '¡Al fuego directo y sin miedo!'
  },
  {
    id: 'fernanda',
    name: 'Fernanda',
    title: 'La Dama del Filo',
    category: 'CONCURSANTE',
    portrait: 'assets/portraits/fernanda.png',
    spriteSheet: 'assets/fighters/fernanda_sheet.png',
    spriteReady: true,
    frameCount: 8,
    weapon: 'chef_knife',
    weaponName: 'Cuchillo de Chef',
    stats: { speed: 5, power: 4, defense: 3 },
    specialName: 'Corte Maestro',
    quote: '¡Precisión y sazón en cada golpe!'
  },
  {
    id: 'america',
    name: 'América',
    title: 'La Sabiduría de la Olla',
    category: 'CONCURSANTE',
    portrait: 'assets/portraits/america.png',
    spriteSheet: 'assets/fighters/america_sheet.png',
    spriteReady: true,
    frameCount: 8,
    weapon: 'wooden_spoon',
    weaponName: 'Cuchara de Palo',
    stats: { speed: 3, power: 4, defense: 5 },
    specialName: 'Receta de la Abuela',
    quote: '¡Con cariño... pero con cuchara firme!'
  },
  {
    id: 'franchesca',
    name: 'Franchesca',
    title: 'La Furia del Rallador',
    category: 'CONCURSANTE',
    portrait: 'assets/portraits/franchesca.png',
    spriteSheet: 'assets/fighters/franchesca_sheet.png',
    spriteReady: true,
    frameCount: 8,
    weapon: 'grater',
    weaponName: 'Rallador de Acero',
    stats: { speed: 5, power: 3, defense: 3 },
    specialName: 'Rallado Supersónico',
    quote: '¡Te voy a dejar rallado como queso!'
  },
  {
    id: 'don_jona',
    name: 'Don Jona',
    title: 'El Maestro de la Plancha',
    category: 'CONCURSANTE',
    portrait: 'assets/portraits/don_jona.png',
    spriteSheet: 'assets/fighters/don_jona_sheet.png',
    spriteReady: true,
    frameCount: 8,
    weapon: 'spatula',
    weaponName: 'Espátula de Fuego',
    stats: { speed: 4, power: 4, defense: 4 },
    specialName: 'Volteo Flameante',
    quote: '¡Vuelta y vuelta en la plancha!'
  },
  {
    id: 'santo_chocolate',
    name: 'Luis "Santo Chocolate"',
    title: 'El Alquimista del Cacao',
    category: 'CONCURSANTE',
    portrait: 'assets/portraits/santo_chocolate.png',
    spriteSheet: 'assets/fighters/santo_chocolate_sheet.png',
    spriteReady: true,
    frameCount: 8,
    weapon: 'rolling_pin',
    weaponName: 'Uslero Artesanal',
    stats: { speed: 4, power: 5, defense: 3 },
    specialName: 'Tormenta de Cacao',
    quote: '¡Dulce por fuera, demoledor por dentro!'
  },
  {
    id: 'rosita',
    name: 'Rosita',
    title: 'La Dama del Tenedor',
    category: 'CONCURSANTE',
    portrait: 'assets/portraits/rosita.png',
    spriteSheet: 'assets/fighters/rosita_sheet.png',
    spriteReady: true,
    frameCount: 8,
    weapon: 'giant_fork',
    weaponName: 'Tenedor Gigante',
    stats: { speed: 4, power: 4, defense: 4 },
    specialName: 'Estocada Gourmet',
    quote: '¡A pinchar sabores sin piedad!'
  },
  {
    id: 'valentina',
    name: 'Valentina',
    title: 'La Tormenta Dulce',
    category: 'CONCURSANTE',
    portrait: 'assets/portraits/valentina.png',
    spriteSheet: 'assets/fighters/valentina_sheet.png',
    spriteReady: true,
    frameCount: 8,
    weapon: 'whisk',
    weaponName: 'Batidor Veloz',
    stats: { speed: 5, power: 3, defense: 4 },
    specialName: 'Batido Relámpago',
    quote: '¡Con ritmo y precisión se gana la cocina!'
  },
  {
    id: 'regina',
    name: 'Regina',
    title: 'La Dama del Cobre',
    category: 'CONCURSANTE',
    portrait: 'assets/portraits/regina.png',
    spriteSheet: 'assets/fighters/regina_sheet.png',
    spriteReady: true,
    frameCount: 8,
    weapon: 'pan',
    weaponName: 'Sartén de Cobre',
    stats: { speed: 3, power: 5, defense: 4 },
    specialName: 'Llama de Cobre',
    quote: '¡Con sazón, temple y sartén firme se gana!'
  },
  {
    id: 'yuhui',
    name: 'Yuhui',
    title: 'Liact MasterChef',
    category: 'PRESENTADORES – LIACT MASTERCHEF',
    isPresenterLiact: true,
    portrait: 'assets/portraits/yuhui.png',
    spriteSheet: 'assets/fighters/yuhui_sheet.png',
    spriteReady: true,
    frameCount: 8,
    weapon: 'ladle',
    weaponName: 'Cucharón de Acero',
    stats: { speed: 5, power: 3, defense: 4 },
    specialName: 'Torbellino Dulce',
    quote: '¡Cocinar con corazón siempre gana!'
  },
  {
    id: 'fran',
    name: 'Fran',
    title: 'Liact MasterChef',
    category: 'PRESENTADORES – LIACT MASTERCHEF',
    isPresenterLiact: true,
    portrait: 'assets/portraits/fran.png',
    spriteSheet: 'assets/fighters/fran_sheet.png',
    spriteReady: true,
    frameCount: 8,
    weapon: 'microphone',
    weaponName: 'Micrófono Liact',
    stats: { speed: 4, power: 3, defense: 3 },
    specialName: 'Crítica Feroz',
    quote: '¡Esto no se lo come ni un chef!'
  },
  {
    id: 'judge_juanma',
    name: 'Chef Juanma',
    title: 'El Veredicto Implacable',
    category: 'CHEF',
    isChefMaster: true,
    portrait: 'assets/portraits/judge_juanma.png',
    spriteSheet: 'assets/fighters/judge_juanma_sheet.png',
    spriteReady: true,
    frameCount: 8,
    weapon: 'chef_knife',
    weaponName: 'Cuchillo de Chef',
    stats: { speed: 4, power: 5, defense: 4 },
    specialName: 'Corte Maestro',
    quote: '¡A lavar los platos, esto es alta cocina!'
  },
  {
    id: 'judge_yann',
    name: 'Chef Yann',
    title: 'El Sazón Francés',
    category: 'CHEF',
    isChefMaster: true,
    portrait: 'assets/portraits/judge_yann.png',
    spriteSheet: 'assets/fighters/judge_yann_sheet.png',
    spriteReady: true,
    frameCount: 8,
    weapon: 'whisk',
    weaponName: 'Batidor Francés',
    stats: { speed: 5, power: 4, defense: 4 },
    specialName: 'Sacré Bleu Torbellino',
    quote: '¡Voilà! ¡Tres estrellas de puro sabor!'
  },
  {
    id: 'judge_fernanda',
    name: 'Chef Fernanda',
    title: 'Estrella Michelin',
    category: 'CHEF',
    isChefMaster: true,
    portrait: 'assets/portraits/judge_fernanda.png',
    spriteSheet: 'assets/fighters/judge_fernanda_sheet.png',
    spriteReady: true,
    frameCount: 8,
    weapon: 'chef_knife',
    weaponName: 'Filo Michelin',
    stats: { speed: 5, power: 5, defense: 3 },
    specialName: 'Emplatado Letal',
    quote: '¡Técnica, sazón y carácter en cada golpe!'
  }
];

// ────────────────────────────────────────────
//  SECCIÓN 3 — ESCENARIOS DISPONIBLES
// ────────────────────────────────────────────
const STAGES = [
  {
    id: 'stage_kitchen',
    name: 'Cocina Master-Chill',
    desc: 'Set televisivo con mesones, ollas, fogones y utensilios',
    file: 'assets/stages/stage_kitchen.png'
  },
  {
    id: 'stage_fire',
    name: 'Cocina en Llamas',
    desc: 'Combate extremo bajo el calor ardiente y la presión del servicio',
    file: 'assets/stages/stage_kitchen_fire.png'
  }
];

// ────────────────────────────────────────────
//  SECCIÓN 4 — CHEFS INVITADOS Y MENSAJES DE RONDA
// ────────────────────────────────────────────
const CHEFS_PANEL = {
  yann: { name: 'Chef Yann', portrait: 'assets/portraits/judge_yann.png' },
  fernanda: { name: 'Chef Fernanda', portrait: 'assets/portraits/judge_fernanda.png' },
  juanma: { name: 'Chef Juanma', portrait: 'assets/portraits/judge_juanma.png' }
};

const CHEF_COMMENT_LINES = {
  start: [
    { chef: 'yann', text: '¡Que empiece el duelo! Quiero ver carácter en esa plancha.' },
    { chef: 'fernanda', text: '¡Hoy se cocina con garra! Demuestren de qué están hechos.' },
    { chef: 'juanma', text: '¡Señores, esto es Master-Chill, aquí no hay perdón para el mal sazón!' },
    { chef: 'yann', text: '¡Vamos, chefs! ¡La cocina de competencia no tiene piedad!' },
    { chef: 'fernanda', text: '¡Que fluya el adrenalín culinario! ¡Esta pelea es épica!' },
    { chef: 'juanma', text: '¡Tres... dos... uno... ¡A COCINAR SIN CUARTEL!' },
    { chef: 'yann', text: '¡El honor del delantal blanco está en juego, señores!' },
    { chef: 'fernanda', text: '¡Que el mejor chef gane esta batalla de sabores!' }
  ],
  hit: [
    { chef: 'yann', text: '¡Mon dieu! ¡Ese golpe fue más duro que un pan duro de tres semanas!' },
    { chef: 'fernanda', text: '¡Eso sí que tuvo picardía! ¡Golpe bien sazonado!' },
    { chef: 'juanma', text: '¡Le dio vuelta la tortilla por completo!' },
    { chef: 'yann', text: '¡Ojo con la defensa, chef! ¡La cocina no espera a nadie!' },
    { chef: 'fernanda', text: '¡Qué combinación! ¡Eso estuvo impecable!' },
    { chef: 'juanma', text: '¡Se le quemó el plato al rival con ese combo!' },
    { chef: 'yann', text: '¡Sacré bleu! ¡Eso duele más que el picante de la abuela!' },
    { chef: 'fernanda', text: '¡Puro sabor y potencia en ese golpe, chef!' },
    { chef: 'juanma', text: '¡Ja! ¡Le faltó condimento a esa defensa!' },
    { chef: 'yann', text: '¡Excelente técnica! ¡Golpe con cuerpo y alma culinaria!' },
    { chef: 'fernanda', text: '¡Eso fue más rápido que cortar cebolla juliana!' },
    { chef: 'juanma', text: '¡El pobre se pegó un porrazo gourmet de los buenos!' }
  ],
  special: [
    { chef: 'yann', text: '¡ATAQUE ESPECIAL! ¡Voilà, eso es cocina de alta técnica!' },
    { chef: 'fernanda', text: '¡Espectacular! ¡Sacó la receta secreta de la abuela!' },
    { chef: 'juanma', text: '¡Qué emplatado de combo más explosivo!' },
    { chef: 'yann', text: '¡Incroyable! ¡Eso fue un Michelin de golpes de alto vuelo!' },
    { chef: 'fernanda', text: '¡EL ESPECIAL! ¡Eso requirió paciencia y dedicación total!' },
    { chef: 'juanma', text: '¡LA TÉCNICA SUPREMA! ¡Este chef no se rinde jamás!' },
    { chef: 'yann', text: '¡Tres estrellas para ese movimiento culinario maestro!' }
  ],
  block: [
    { chef: 'yann', text: '¡Buena tapa de olla! ¡Pero bloquear no sirve para ganar!' },
    { chef: 'fernanda', text: '¡Se protegió justo a tiempo, qué reflejos!' },
    { chef: 'juanma', text: '¡Escudo de acero inoxidable, nada pasa!' },
    { chef: 'yann', text: '¡Eso sí que fue una guardia de hierro fundido profesional!' },
    { chef: 'fernanda', text: '¡Bloqueo perfecto! ¡Como la costra dorada de un croissant!' },
    { chef: 'juanma', text: '¡Ni el hacha de un vikingo rompería esa defensa!' }
  ],
  ko: [
    { chef: 'yann', text: '¡C’est fini! ¡Plato terminado y rival servido en bandeja!' },
    { chef: 'fernanda', text: '¡K.O.! ¡Una victoria contundente con estrella culinaria!' },
    { chef: 'juanma', text: '¡A lavar los platos! ¡Tenemos un ganador indiscutido!' },
    { chef: 'yann', text: '¡Noqueado con elegancia francesa! ¡Qué exquisito final!' },
    { chef: 'fernanda', text: '¡Ha caído como un soufflé mal preparado! ¡K.O. definitivo!' },
    { chef: 'juanma', text: '¡Paf! ¡Al suelo como un pastel de cumpleaños sin harina!' },
    { chef: 'yann', text: '¡El perdedor ha sido eliminado de la cocina de competencia!' }
  ],
  timeout: [
    { chef: 'yann', text: '¡Tiempo cumplido! ¡Manos arriba, los chefs deliberarán!' },
    { chef: 'fernanda', text: '¡Se acabó el tiempo en la cocina! Veamos quién resistió mejor.' },
    { chef: 'juanma', text: '¡Sonó la campana! ¡La decisión está tomada!' },
    { chef: 'yann', text: '¡Fin del tiempo! Le plus résistant aura gagné.' },
    { chef: 'fernanda', text: '¡Se terminó la ronda! ¡Los puntos dictarán el veredicto!' }
  ],
  combo: [
    { chef: 'juanma', text: '¡COMBO! ¡Eso es cocina en cadena, sin parar ni respirar!' },
    { chef: 'fernanda', text: '¡Encadenado brutal! ¡Como una receta de varios tiempos!' },
    { chef: 'yann', text: '¡Un combo digno de los mejores restaurantes del mundo!' },
    { chef: 'juanma', text: '¡No para! ¡Es una metralleta culinaria imparable!' },
    { chef: 'fernanda', text: '¡Golpe tras golpe! ¡Este chef es un demoledor con mandil!' }
  ]
};

function getRandomChefComment(category) {
  const pool = CHEF_COMMENT_LINES[category];
  return pool[Math.floor(Math.random() * pool.length)];
}

// ────────────────────────────────────────────
//  SECCIÓN 5 — PARÁMETROS DE COMBATE
// ────────────────────────────────────────────
const ATTACK_DATA = {
  punch:   { damage: 7,  startup: 4, active: 4, recovery: 6, knockback: 170, hitstun: 13, range: 62 },
  kick:    { damage: 11, startup: 6, active: 4, recovery: 8, knockback: 240, hitstun: 16, range: 74 },
  special: { damage: 18, startup: 10, active: 6, recovery: 15, knockback: 380, hitstun: 22, range: 95, cooldown: 240 }
};

// ────────────────────────────────────────────
//  SECCIÓN 6 — ANIMACIONES DE SPRITE SHEETS REALES
// ────────────────────────────────────────────
function createFighterAnimations(scene, char) {
  if (!char.spriteReady) return;
  const key = 'fighter_' + char.id;
  if (!scene.textures.exists(key)) return;

  const hasFull12 = char.frameCount >= 12;
  const animSpecs = hasFull12
    ? [
        { name: 'idle',    frames: [0],       rate: 3,  loop: true },
        { name: 'walk',    frames: [1, 2],    rate: 7,  loop: true },
        { name: 'jump',    frames: [3],       rate: 1,  loop: false },
        { name: 'fall',    frames: [3],       rate: 1,  loop: false },
        { name: 'crouch',  frames: [9],       rate: 1,  loop: false },
        { name: 'punch',   frames: [8, 0],    rate: 10, loop: false },
        { name: 'kick',    frames: [5, 0],    rate: 9,  loop: false },
        { name: 'special', frames: [6, 4, 4], rate: 9,  loop: false },
        { name: 'block',   frames: [6],       rate: 1,  loop: false },
        { name: 'hurt',    frames: [10],      rate: 1,  loop: false },
        { name: 'ko',      frames: [11],      rate: 1,  loop: false },
        { name: 'victory', frames: [7],       rate: 1,  loop: false }
      ]
    : [
        { name: 'idle',    frames: [0],       rate: 3,  loop: true },
        { name: 'walk',    frames: [1, 2],    rate: 7,  loop: true },
        { name: 'jump',    frames: [3],       rate: 1,  loop: false },
        { name: 'fall',    frames: [3],       rate: 1,  loop: false },
        { name: 'crouch',  frames: [6],       rate: 1,  loop: false },
        { name: 'punch',   frames: [6, 4, 0], rate: 12, loop: false },
        { name: 'kick',    frames: [5, 0],    rate: 9,  loop: false },
        { name: 'special', frames: [6, 4, 4], rate: 8,  loop: false },
        { name: 'block',   frames: [6],       rate: 1,  loop: false },
        { name: 'hurt',    frames: [3],       rate: 1,  loop: false },
        { name: 'ko',      frames: [3],       rate: 1,  loop: false },
        { name: 'victory', frames: [7],       rate: 1,  loop: false }
      ];

  animSpecs.forEach(a => {
    const aKey = char.id + '_' + a.name;
    if (scene.anims.exists(aKey)) scene.anims.remove(aKey);
    scene.anims.create({
      key: aKey,
      frames: scene.anims.generateFrameNumbers(key, { frames: a.frames }),
      frameRate: a.rate,
      repeat: a.loop ? -1 : 0
    });
  });
}

// ────────────────────────────────────────────
//  SECCIÓN 7 — CLASE FIGHTER
// ────────────────────────────────────────────
const SPECIAL_THEMES = {
  don_hugo:        { outer: 0xFF5500, mid: 0xFFAA11, core: 0xFFF5B0 },
  kenny:           { outer: 0xFF1144, mid: 0xFF7722, core: 0xFFEE88 },
  cynthia:         { outer: 0xEE6600, mid: 0xFFCC22, core: 0xFFFFFF },
  stana:           { outer: 0x00BBFF, mid: 0x66EEFF, core: 0xFFFFFF },
  nattida:         { outer: 0xCC1100, mid: 0xFF6600, core: 0xFFFF99 },
  nicolas:         { outer: 0xFF6600, mid: 0xFFBB33, core: 0xFFF2B2 },
  fran:            { outer: 0xFF2288, mid: 0xFF88CC, core: 0xFFF0FA },
  yuhui:           { outer: 0xEE9900, mid: 0xFFDD44, core: 0xFFFFFF },
  ariel:           { outer: 0xFF8800, mid: 0xFFCC44, core: 0xFFF6CC },
  felipe:          { outer: 0xDD3300, mid: 0xFF8811, core: 0xFFEE99 },
  fernanda:        { outer: 0xFF4400, mid: 0xFF9933, core: 0xFFFFCC },
  america:         { outer: 0x88CC00, mid: 0xFFEE44, core: 0xFFFFFF },
  franchesca:      { outer: 0x00CCAA, mid: 0x66FFEE, core: 0xFFFFFF },
  don_jona:        { outer: 0xFF4411, mid: 0xFFAA22, core: 0xFFF8C0 },
  santo_chocolate: { outer: 0xAA4400, mid: 0xEE9933, core: 0xFFF0C0 },
  rosita:          { outer: 0xFF5500, mid: 0xFFAA33, core: 0xFFFFFF },
  valentina:       { outer: 0x33AAFF, mid: 0x99EEFF, core: 0xFFFFFF },
  regina:          { outer: 0xAA3311, mid: 0xEE8833, core: 0xFFF3C4 },
  judge_juanma:    { outer: 0xCC1122, mid: 0xFF7711, core: 0xFFF4B8 },
  judge_yann:      { outer: 0x1177FF, mid: 0x66DDFF, core: 0xFFFFFF },
  judge_fernanda:  { outer: 0xAA22EE, mid: 0xFFAA33, core: 0xFFFFFF },
  default:         { outer: 0xFF4400, mid: 0xFFAA00, core: 0xFFFFAA }
};

const CHEF_ASSIST_IDS = ['judge_juanma', 'judge_yann', 'judge_fernanda'];

const CHEF_ASSIST_DATA = {
  judge_juanma: {
    displayName: 'CHEF JUANMA',
    portraitKey: 'judge_juanma',
    assistVoiceFile: 'assets/audio/chef_juanma_assist.m4a',
    quotes: [
      '¡Permiso! ¡Aquí mando yo en la plancha!',
      '¡A ver si aprenden cómo se cocina bajo presión!'
    ],
    farewell: '¡Listo, ahora remata ese plato!'
  },
  judge_yann: {
    displayName: 'CHEF YANN',
    portraitKey: 'judge_yann',
    assistVoiceFile: 'assets/audio/chef_yann_assist.m4a',
    quotes: [
      '¡Mon dieu! ¡Voy a poner orden en esta cocina!',
      '¡Voilà! ¡Llegó el refuerzo de tres estrellas!'
    ],
    farewell: '¡Bonne chance, chef!'
  },
  judge_fernanda: {
    displayName: 'CHEF FERNANDA',
    portraitKey: 'judge_fernanda',
    assistVoiceFile: 'assets/audio/chef_fernanda_assist.m4a',
    quotes: [
      '¡Con técnica y carácter damos vuelta este duelo!',
      '¡Déjame este plato a mí por cinco segundos!'
    ],
    farewell: '¡Ahora sigue tú con todo el sazón!'
  }
};

// Personalidad visual de impacto por arma/personaje
const WEAPON_FX_STYLE = {
  blowtorch:    'flame',
  frying_pan:   'flame',
  pan:          'flame',
  spatula:      'flame',
  knife:        'slash',
  chef_knife:   'slash',
  grater:       'slash',
  guitar:       'electric',
  whisk:        'electric',
  rolling_pin:  'impact',
  wooden_spoon: 'impact',
  giant_fork:   'impact',
  ladle:        'impact',
  microphone:   'impact'
};

// Administrador Central de Audio (Música Arcade + SFX + Audio de asistencia de Chefs)
const AudioManager = {
  ctx: null,
  masterGain: null,
  musicGain: null,
  sfxGain: null,
  musicEnabled: true,
  sfxEnabled: true,
  musicVolume: 0.45,
  sfxVolume: 0.75,
  unlocked: false,
  currentTrack: null,
  desiredTrack: null,
  musicTimer: null,
  stepIndex: 0,
  activeVoices: 0,
  maxVoices: 14,
  lastPlayedAt: {},
  history: [],
  assistRawBuffers: {},
  assistAudioBuffers: {},
  activeChefClip: null,
  musicDucked: false,

  init() {
    this.loadPrefs();
    const unlockOnce = () => this.unlock();
    window.addEventListener('pointerdown', unlockOnce, { passive: true });
    window.addEventListener('touchend', unlockOnce, { passive: true });
    window.addEventListener('click', unlockOnce, { passive: true });
    window.addEventListener('keydown', unlockOnce, { passive: true });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        this.stopMusic(true);
        if (this.ctx && this.ctx.state === 'running') {
          try { this.ctx.suspend(); } catch (_) {}
        }
      } else if (this.unlocked) {
        this.unlock();
      }
    });
  },

  loadPrefs() {
    try {
      const raw = window.localStorage && window.localStorage.getItem('masterchill_audio_v1');
      if (!raw) return;
      const p = JSON.parse(raw);
      if (typeof p.musicEnabled === 'boolean') this.musicEnabled = p.musicEnabled;
      if (typeof p.sfxEnabled === 'boolean') this.sfxEnabled = p.sfxEnabled;
      if (typeof p.musicVolume === 'number') this.musicVolume = Math.max(0, Math.min(1, p.musicVolume));
      if (typeof p.sfxVolume === 'number') this.sfxVolume = Math.max(0, Math.min(1, p.sfxVolume));
    } catch (_) {}
  },

  savePrefs() {
    try {
      if (!window.localStorage) return;
      window.localStorage.setItem('masterchill_audio_v1', JSON.stringify({
        musicEnabled: this.musicEnabled,
        sfxEnabled: this.sfxEnabled,
        musicVolume: this.musicVolume,
        sfxVolume: this.sfxVolume
      }));
    } catch (_) {}
  },

  ensureContext() {
    if (this.ctx) {
      if (this.ctx.state !== 'running') {
        try { this.ctx.resume(); } catch (_) {}
      }
      return this.ctx;
    }
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      this.ctx = new AC();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.9;
      this.masterGain.connect(this.ctx.destination);

      this.musicGain = this.ctx.createGain();
      this.musicGain.gain.value = this.musicEnabled ? this.musicVolume : 0;
      this.musicGain.connect(this.masterGain);

      this.sfxGain = this.ctx.createGain();
      this.sfxGain.gain.value = this.sfxEnabled ? this.sfxVolume : 0;
      this.sfxGain.connect(this.masterGain);
    } catch (_) {}
    return this.ctx;
  },

  unlock() {
    this.unlocked = true;
    const ctx = this.ensureContext();
    if (ctx && ctx.state !== 'running') {
      try {
        ctx.resume().then(() => {
          if (this.desiredTrack && !this.currentTrack && this.musicEnabled && !document.hidden) {
            this.startMusicTrack(this.desiredTrack);
          }
        }).catch(() => {});
      } catch (_) {}
    } else if (this.desiredTrack && !this.currentTrack && this.musicEnabled && !document.hidden) {
      this.startMusicTrack(this.desiredTrack);
    }
  },

  applyGains() {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    if (this.musicGain) {
      const targetMusic = this.musicEnabled
        ? (this.musicDucked ? this.musicVolume * 0.35 : this.musicVolume)
        : 0;
      this.musicGain.gain.setTargetAtTime(targetMusic, now, 0.03);
    }
    if (this.sfxGain) {
      this.sfxGain.gain.setTargetAtTime(this.sfxEnabled ? this.sfxVolume : 0, now, 0.015);
    }
    if (this.activeChefClip && this.activeChefClip.audioEl) {
      this.activeChefClip.audioEl.volume = this.sfxEnabled ? Math.max(0, Math.min(1, this.sfxVolume)) : 0;
    }
  },

  setMusicEnabled(val) {
    this.musicEnabled = !!val;
    this.applyGains();
    this.savePrefs();
    if (!this.musicEnabled) {
      this.stopMusic(true);
    } else if (this.desiredTrack) {
      this.startMusicTrack(this.desiredTrack);
    }
  },

  setSfxEnabled(val) {
    this.sfxEnabled = !!val;
    if (!this.sfxEnabled) this.stopChefAssistClip();
    this.applyGains();
    this.savePrefs();
  },

  setMusicVolume(v) {
    this.musicVolume = Math.max(0, Math.min(1, Number(v)));
    this.applyGains();
    this.savePrefs();
  },

  setSfxVolume(v) {
    this.sfxVolume = Math.max(0, Math.min(1, Number(v)));
    this.applyGains();
    this.savePrefs();
  },

  record(type, detail) {
    this.history.push({ type, detail, time: Date.now() });
    if (this.history.length > 60) this.history.shift();
  },

  canPlaySfx(key, cooldownMs) {
    if (!this.sfxEnabled) return false;
    const now = performance.now ? performance.now() : Date.now();
    const last = this.lastPlayedAt[key] || 0;
    if (now - last < (cooldownMs || 65)) return false;
    if (this.activeVoices >= this.maxVoices) return false;
    this.lastPlayedAt[key] = now;
    return true;
  },

  playTone(freqStart, freqEnd, duration, waveType, gainVal, delaySec, busName) {
    const ctx = this.ensureContext();
    if (!ctx || ctx.state !== 'running') return;
    const isMusic = busName === 'music';
    if (isMusic && !this.musicEnabled) return;
    if (!isMusic && !this.sfxEnabled) return;
    const bus = isMusic ? this.musicGain : this.sfxGain;
    if (!bus) return;
    try {
      const now = ctx.currentTime + (delaySec || 0);
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = waveType || 'triangle';
      osc.frequency.setValueAtTime(Math.max(25, freqStart), now);
      if (freqEnd && freqEnd !== freqStart) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(25, freqEnd), now + duration);
      }
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(gainVal || 0.14, now + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      osc.connect(gain);
      gain.connect(bus);
      if (!isMusic) {
        this.activeVoices++;
        let freed = false;
        const freeVoice = () => {
          if (freed) return;
          freed = true;
          if (this.activeVoices > 0) this.activeVoices--;
        };
        osc.onended = freeVoice;
        window.setTimeout(freeVoice, Math.ceil(((delaySec || 0) + duration + 0.08) * 1000));
      }
      osc.start(now);
      osc.stop(now + duration + 0.02);
    } catch (_) {}
  },

  playNoiseBurst(duration, gainVal, filterFreq, delaySec, busName) {
    const ctx = this.ensureContext();
    if (!ctx || ctx.state !== 'running') return;
    const isMusic = busName === 'music';
    if (isMusic && !this.musicEnabled) return;
    if (!isMusic && !this.sfxEnabled) return;
    const bus = isMusic ? this.musicGain : this.sfxGain;
    if (!bus) return;
    try {
      const now = ctx.currentTime + (delaySec || 0);
      const bufferSize = Math.max(256, Math.floor(ctx.sampleRate * duration));
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;
      const src = ctx.createBufferSource();
      src.buffer = buffer;
      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(filterFreq || 900, now);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(gainVal || 0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      src.connect(filter);
      filter.connect(gain);
      gain.connect(bus);
      if (!isMusic) {
        this.activeVoices++;
        let freed = false;
        const freeVoice = () => {
          if (freed) return;
          freed = true;
          if (this.activeVoices > 0) this.activeVoices--;
        };
        src.onended = freeVoice;
        window.setTimeout(freeVoice, Math.ceil(((delaySec || 0) + duration + 0.08) * 1000));
      }
      src.start(now);
      src.stop(now + duration + 0.02);
    } catch (_) {}
  },

  // ── SECUENCIADOR MUSICAL ARCADE ──
  TRACKS: {
    menu: {
      stepMs: 125,
      leadWave: 'square',
      lead: [523,0,659,0, 784,0,659,587, 523,0,587,659, 784,0,880,0, 784,0,659,0, 587,0,659,523, 440,0,523,0, 587,0,392,0],
      bass: [131,0,131,0, 165,0,196,0, 175,0,175,0, 196,0,196,0, 131,0,131,0, 147,0,165,0, 110,0,131,0, 196,0,147,0]
    },
    battle: {
      stepMs: 102,
      leadWave: 'sawtooth',
      lead: [330,0,392,440, 494,0,440,392, 330,330,0,392, 523,0,494,440, 294,0,349,392, 440,0,392,349, 330,0,392,494, 659,0,587,494],
      bass: [110,110,220,110, 110,110,220,110, 131,131,262,131, 147,147,165,165, 98,98,196,98, 98,98,196,98, 110,110,147,147, 165,165,196,165]
    },
    battle_fire: {
      stepMs: 95,
      leadWave: 'square',
      lead: [392,440,494,0, 587,0,523,494, 440,0,523,587, 659,0,587,523, 349,392,440,0, 523,0,494,440, 392,440,494,587, 784,0,659,587],
      bass: [98,98,196,98, 110,110,220,110, 131,131,262,131, 147,147,196,147, 87,87,175,87, 98,98,196,98, 110,110,147,147, 165,165,220,165]
    },
    victory: {
      stepMs: 130,
      leadWave: 'triangle',
      lead: [523,0,659,0, 784,0,1046,0, 880,0,784,880, 1046,0,0,0, 659,0,784,0, 880,0,1046,0, 1175,0,1046,880, 784,0,0,0],
      bass: [131,0,196,0, 262,0,196,0, 175,0,220,0, 262,0,196,0, 165,0,196,0, 175,0,220,0, 196,0,247,0, 262,0,196,0]
    },
    defeat: {
      stepMs: 170,
      leadWave: 'triangle',
      lead: [392,0,349,0, 330,0,294,0, 262,0,294,0, 330,0,0,0, 349,0,330,0, 294,0,262,0, 247,0,220,0, 196,0,0,0],
      bass: [110,0,165,0, 98,0,147,0, 87,0,131,0, 82,0,123,0, 87,0,131,0, 82,0,123,0, 73,0,110,0, 65,0,98,0]
    }
  },

  playMusic(trackName) {
    this.desiredTrack = trackName;
    if (!this.musicEnabled) {
      this.stopMusic(true);
      return;
    }
    if (this.currentTrack === trackName && this.musicTimer) return;
    this.startMusicTrack(trackName);
  },

  startMusicTrack(trackName) {
    const spec = this.TRACKS[trackName];
    if (!spec) return;
    this.stopMusic(true);
    this.currentTrack = trackName;
    this.stepIndex = 0;
    this.record('music_start', trackName);

    const ctx = this.ensureContext();
    if (!ctx || ctx.state !== 'running') {
      // Se iniciará automáticamente en cuanto el navegador desbloquee audio
      this.currentTrack = null;
      return;
    }

    const tick = () => {
      if (!this.musicEnabled || this.currentTrack !== trackName) return;
      const i = this.stepIndex % spec.lead.length;
      const note = spec.lead[i];
      const bass = spec.bass[i];
      if (note > 0) {
        this.playTone(note, note, (spec.stepMs / 1000) * 0.88, spec.leadWave, 0.085, 0, 'music');
      }
      if (bass > 0) {
        this.playTone(bass, bass, (spec.stepMs / 1000) * 0.92, 'triangle', 0.11, 0, 'music');
      }
      // Percusión chiptune arcade según modo
      if (trackName === 'battle' || trackName === 'battle_fire') {
        if (i % 4 === 0) this.playTone(120, 48, 0.07, 'sine', 0.13, 0, 'music');
        if (i % 4 === 2) this.playNoiseBurst(0.055, 0.06, 1900, 0, 'music');
        if (i % 2 === 1) this.playNoiseBurst(0.025, 0.025, 4200, 0, 'music');
      } else if (trackName === 'menu' || trackName === 'victory') {
        if (i % 8 === 0) this.playTone(110, 50, 0.07, 'sine', 0.10, 0, 'music');
        if (i % 8 === 4) this.playNoiseBurst(0.04, 0.04, 2400, 0, 'music');
      }
      this.stepIndex++;
    };

    tick();
    this.musicTimer = window.setInterval(tick, spec.stepMs);
  },

  stopMusic(keepDesired) {
    if (this.musicTimer) {
      window.clearInterval(this.musicTimer);
      this.musicTimer = null;
    }
    if (this.currentTrack) {
      this.record('music_stop', this.currentTrack);
    }
    this.currentTrack = null;
    if (!keepDesired) this.desiredTrack = null;
  },

  // ── EFECTOS DE SONIDO (CON ANTI-SPAM) ──
  playMenuMove() {
    if (!this.canPlaySfx('menu_move', 45)) return;
    this.record('sfx', 'menu_move');
    this.playTone(540, 720, 0.055, 'square', 0.08, 0);
  },
  playMenuConfirm() {
    if (!this.canPlaySfx('menu_confirm', 90)) return;
    this.record('sfx', 'menu_confirm');
    this.playTone(523, 659, 0.08, 'triangle', 0.14, 0);
    this.playTone(784, 1046, 0.14, 'triangle', 0.14, 0.06);
  },
  playMenuBack() {
    if (!this.canPlaySfx('menu_back', 80)) return;
    this.record('sfx', 'menu_back');
    this.playTone(440, 260, 0.09, 'triangle', 0.11, 0);
  },
  playJump() {
    if (!this.canPlaySfx('jump', 110)) return;
    this.record('sfx', 'jump');
    this.playTone(220, 520, 0.14, 'triangle', 0.12, 0);
  },
  playLand() {
    if (!this.canPlaySfx('land', 110)) return;
    this.record('sfx', 'land');
    this.playTone(130, 55, 0.08, 'sine', 0.10, 0);
    this.playNoiseBurst(0.06, 0.06, 420, 0);
  },
  playAttackSwing(type) {
    if (!this.canPlaySfx('swing_' + type, 75)) return;
    this.record('sfx', 'swing_' + type);
    if (type === 'kick') {
      this.playNoiseBurst(0.11, 0.10, 880, 0);
      this.playTone(250, 120, 0.09, 'triangle', 0.08, 0);
    } else {
      this.playNoiseBurst(0.08, 0.09, 1250, 0);
    }
  },
  playHitLight() {
    if (!this.canPlaySfx('hit_light', 65)) return;
    this.record('sfx', 'hit_light');
    this.playNoiseBurst(0.09, 0.16, 950, 0);
    this.playTone(220, 75, 0.10, 'square', 0.14, 0);
  },
  playHitHeavy() {
    if (!this.canPlaySfx('hit_heavy', 80)) return;
    this.record('sfx', 'hit_heavy');
    this.playNoiseBurst(0.16, 0.22, 720, 0);
    this.playTone(180, 48, 0.18, 'sawtooth', 0.18, 0);
    this.playTone(480, 140, 0.12, 'square', 0.10, 0.02);
  },
  playBlock() {
    if (!this.canPlaySfx('block', 75)) return;
    this.record('sfx', 'block');
    this.playTone(620, 480, 0.09, 'square', 0.12, 0);
    this.playTone(1180, 890, 0.11, 'triangle', 0.10, 0.01);
  },
  playSpecial() {
    if (!this.canPlaySfx('special', 140)) return;
    this.record('sfx', 'special');
    this.playNoiseBurst(0.24, 0.18, 1650, 0);
    this.playTone(300, 880, 0.20, 'sawtooth', 0.14, 0);
    this.playTone(580, 1180, 0.22, 'triangle', 0.12, 0.05);
  },
  playCombo(count) {
    if (!this.canPlaySfx('combo', 80)) return;
    this.record('sfx', 'combo_' + count);
    const base = 520 + Math.min(count, 8) * 65;
    this.playTone(base, base * 1.25, 0.11, 'triangle', 0.13, 0);
  },
  playRoundStart() {
    if (!this.canPlaySfx('round_start', 250)) return;
    this.record('sfx', 'round_start');
    this.playTone(880, 880, 0.14, 'triangle', 0.15, 0);
    this.playTone(1175, 1175, 0.24, 'triangle', 0.16, 0.14);
  },
  playCountdownTick(num) {
    if (!this.canPlaySfx('countdown_' + num, 120)) return;
    this.record('sfx', 'countdown_' + num);
    const freqs = { 3: 440, 2: 523, 1: 659 };
    const f = freqs[num] || 480;
    this.playNoiseBurst(0.08, 0.13, 1200, 0);
    this.playTone(f, f * 1.12, 0.16, 'square', 0.14, 0);
  },
  playCookStart() {
    if (!this.canPlaySfx('cook_start', 200)) return;
    this.record('sfx', 'cook_start');
    this.playNoiseBurst(0.22, 0.18, 1500, 0);
    this.playTone(523, 659, 0.12, 'triangle', 0.15, 0);
    this.playTone(659, 784, 0.16, 'sawtooth', 0.12, 0.08);
    this.playTone(1046, 1046, 0.22, 'triangle', 0.15, 0.16);
  },
  playOidoBang() {
    if (!this.canPlaySfx('oido_bang', 220)) return;
    this.record('sfx', 'oido_bang');
    this.playNoiseBurst(0.26, 0.22, 1800, 0);
    this.playTone(180, 58, 0.24, 'sawtooth', 0.20, 0);
    this.playTone(880, 1318, 0.20, 'square', 0.13, 0.03);
    this.playTone(1318, 1568, 0.26, 'triangle', 0.15, 0.11);
  },
  playHostChime() {
    if (!this.canPlaySfx('host_chime', 180)) return;
    this.record('sfx', 'host_chime');
    this.playTone(659, 784, 0.10, 'sine', 0.11, 0);
    this.playTone(987, 1175, 0.14, 'sine', 0.11, 0.07);
  },
  playSpecialReady() {
    if (!this.canPlaySfx('special_ready', 450)) return;
    this.record('sfx', 'special_ready');
    this.playTone(784, 1046, 0.10, 'triangle', 0.11, 0);
    this.playTone(1046, 1568, 0.15, 'sine', 0.12, 0.07);
  },
  playRoundEnd(reason) {
    if (!this.canPlaySfx('round_end', 250)) return;
    this.record('sfx', 'round_end_' + reason);
    if (reason === 'ko') {
      this.playTone(987, 987, 0.14, 'triangle', 0.16, 0);
      this.playTone(987, 987, 0.14, 'triangle', 0.16, 0.16);
      this.playTone(1318, 1318, 0.28, 'triangle', 0.17, 0.32);
    } else {
      this.playTone(520, 390, 0.22, 'sawtooth', 0.14, 0);
      this.playTone(390, 260, 0.28, 'sawtooth', 0.14, 0.18);
    }
  },
  playKOImpact() {
    if (!this.canPlaySfx('ko_impact', 300)) return;
    this.record('sfx', 'ko_impact');
    this.playNoiseBurst(0.32, 0.25, 520, 0);
    this.playTone(140, 38, 0.34, 'sawtooth', 0.22, 0);
    this.playTone(420, 90, 0.26, 'square', 0.15, 0.03);
  },
  playVictoryFanfare() {
    if (!this.canPlaySfx('victory', 350)) return;
    this.record('sfx', 'victory');
    this.playTone(523, 523, 0.10, 'triangle', 0.14, 0);
    this.playTone(659, 659, 0.10, 'triangle', 0.14, 0.10);
    this.playTone(784, 784, 0.12, 'triangle', 0.15, 0.20);
    this.playTone(1046, 1046, 0.30, 'triangle', 0.16, 0.32);
  },
  playDefeatSting() {
    if (!this.canPlaySfx('defeat', 350)) return;
    this.record('sfx', 'defeat');
    this.playTone(392, 370, 0.15, 'triangle', 0.14, 0);
    this.playTone(349, 311, 0.18, 'triangle', 0.14, 0.16);
    this.playTone(261, 196, 0.34, 'sawtooth', 0.12, 0.34);
  },
  preloadAssistClips(assetVer) {
    const ver = assetVer || '';
    Object.keys(CHEF_ASSIST_DATA).forEach(chefId => {
      const meta = CHEF_ASSIST_DATA[chefId];
      if (!meta || !meta.assistVoiceFile || this.assistRawBuffers[chefId]) return;
      const url = meta.assistVoiceFile + ver;
      if (typeof fetch === 'function') {
        fetch(url)
          .then(res => (res.ok ? res.arrayBuffer() : null))
          .then(buf => {
            if (!buf) return;
            this.assistRawBuffers[chefId] = buf;
            if (this.ctx && typeof this.ctx.decodeAudioData === 'function') {
              try {
                this.ctx.decodeAudioData(buf.slice(0), decoded => {
                  if (decoded) this.assistAudioBuffers[chefId] = decoded;
                }, () => {});
              } catch (_) {}
            }
          })
          .catch(() => {});
      }
    });
  },

  stopChefAssistClip() {
    if (this.activeChefClip) {
      const cur = this.activeChefClip;
      this.activeChefClip = null;
      if (cur.source) {
        try { cur.source.onended = null; cur.source.stop(0); cur.source.disconnect(); } catch (_) {}
      }
      if (cur.audioEl) {
        try { cur.audioEl.onended = null; cur.audioEl.pause(); cur.audioEl.currentTime = 0; } catch (_) {}
      }
    }
    if (this.musicDucked) {
      this.musicDucked = false;
      this.applyGains();
    }
  },

  playChefAssistClip(chefId) {
    const meta = CHEF_ASSIST_DATA[chefId];
    if (!meta || !meta.assistVoiceFile) return false;
    if (!this.sfxEnabled) return false;

    this.stopChefAssistClip();
    this.record('assist_voice', chefId);

    this.musicDucked = true;
    this.applyGains();

    const finishClip = (clipObj) => {
      if (this.activeChefClip === clipObj) {
        this.activeChefClip = null;
        this.musicDucked = false;
        this.applyGains();
      }
    };

    const ctx = this.ensureContext();
    const decoded = this.assistAudioBuffers[chefId];
    if (ctx && ctx.state === 'running' && decoded && this.sfxGain) {
      try {
        const src = ctx.createBufferSource();
        const boostGain = ctx.createGain();
        src.buffer = decoded;
        boostGain.gain.value = 1.15;
        src.connect(boostGain);
        boostGain.connect(this.sfxGain);
        const clipObj = { chefId, source: src, audioEl: null };
        this.activeChefClip = clipObj;
        src.onended = () => finishClip(clipObj);
        src.start(0);
        return true;
      } catch (_) {}
    }

    // Decodificar para próximos usos si ya tenemos rawBuffer
    if (ctx && this.assistRawBuffers[chefId] && !this.assistAudioBuffers[chefId]) {
      try {
        ctx.decodeAudioData(this.assistRawBuffers[chefId].slice(0), dec => {
          if (dec) this.assistAudioBuffers[chefId] = dec;
        }, () => {});
      } catch (_) {}
    }

    try {
      const audioEl = new Audio(meta.assistVoiceFile);
      audioEl.volume = Math.max(0, Math.min(1, this.sfxVolume));
      const clipObj = { chefId, source: null, audioEl };
      this.activeChefClip = clipObj;
      audioEl.onended = () => finishClip(clipObj);
      audioEl.onerror = () => finishClip(clipObj);
      const p = audioEl.play();
      if (p && typeof p.catch === 'function') p.catch(() => finishClip(clipObj));
      return true;
    } catch (_) {
      this.musicDucked = false;
      this.applyGains();
      return false;
    }
  },

  playAssistEnter(chefId) {
    this.playChefAssistClip(chefId);
    if (!this.canPlaySfx('assist_enter', 250)) return;
    this.record('assist_enter', chefId);
    this.playNoiseBurst(0.22, 0.16, 1200, 0);
    this.playTone(392, 523, 0.12, 'triangle', 0.14, 0);
    this.playTone(523, 659, 0.14, 'triangle', 0.15, 0.08);
    this.playTone(659, 784, 0.20, 'sawtooth', 0.11, 0.16);
    this.playTone(1046, 1046, 0.24, 'sine', 0.12, 0.24);
  },
  playAssistAttack(type) {
    if (!this.canPlaySfx('assist_atk_' + type, 80)) return;
    this.record('assist_attack', type);
    if (type === 'special') {
      this.playNoiseBurst(0.22, 0.17, 1600, 0);
      this.playTone(320, 960, 0.20, 'sawtooth', 0.13, 0);
      this.playTone(640, 1280, 0.18, 'triangle', 0.12, 0.05);
    } else if (type === 'kick') {
      this.playNoiseBurst(0.13, 0.15, 900, 0);
      this.playTone(210, 75, 0.13, 'square', 0.12, 0);
    } else {
      this.playNoiseBurst(0.09, 0.14, 1100, 0);
      this.playTone(260, 110, 0.09, 'triangle', 0.13, 0);
    }
  },
  playAssistExit(chefId) {
    if (!this.canPlaySfx('assist_exit', 250)) return;
    this.record('assist_exit', chefId);
    this.playNoiseBurst(0.20, 0.13, 1400, 0);
    this.playTone(880, 440, 0.16, 'sine', 0.13, 0);
    this.playTone(659, 330, 0.22, 'triangle', 0.11, 0.09);
  }
};
AudioManager.init();
const SoundFX = AudioManager;

class Fighter {
  constructor(scene, x, y, charId, playerNum) {
    this.scene = scene;
    this.charData = CHARACTERS.find(c => c.id === charId);
    this.playerNum = playerNum;

    this.x = x;
    this.y = y;
    this.vx = 0;
    this.vy = 0;
    this.facing = playerNum === 1 ? 1 : -1;

    this.health = 200;
    this.maxHealth = 200;
    this.state = 'idle';
    this.stateTimer = 0;
    this.attackId = 0;
    this.grounded = true;
    this.specialCooldown = 0;
    this.comboCount = 0;
    this.comboTimer = 0;
    this.hitstun = 0;
    this.blockstun = 0;
    this.invulnerable = 0;

    this.baseScale = 1.12;
    this.baseOriginY = 0.953; // BASELINE_Y = 286 / 300

    this.shadow = scene.add.ellipse(x, GROUND_Y, 128, 22, 0x000000, 0.42).setDepth(9);

    const texKey = 'fighter_' + charId;
    this.sprite = scene.add.sprite(x, y, texKey, 0);
    this.sprite.setOrigin(0.5, this.baseOriginY);
    this.sprite.play(charId + '_idle');
    this.sprite.setScale(this.baseScale);
    this.sprite.setDepth(10);

    if (this.facing < 0) this.sprite.setFlipX(true);

    const spd = this.charData.stats.speed;
    this.walkSpeed = 295 + spd * 18;
    this.jumpForce = -730 - spd * 10;

    this.powerMod = 0.85 + this.charData.stats.power * 0.08;
    this.defenseMod = 1.0 - this.charData.stats.defense * 0.05;
    this.fxItems = [];

    this.alive = true;
    this.canAct = true;

    const label = playerNum === 2 ? `${this.charData.name} (CPU)` : this.charData.name;
    this.nameTag = scene.add.text(x, y + 6, label, {
      fontSize: '14px', fontFamily: 'Arial', fontStyle: 'bold',
      color: playerNum === 1 ? '#66BBFF' : '#FF6666',
      stroke: '#000', strokeThickness: 3
    }).setOrigin(0.5, 0).setDepth(11);
  }

  setState(newState) {
    if (this.state === newState) return;
    this.state = newState;

    this.sprite.setAngle(0);
    this.sprite.setOrigin(0.5, this.baseOriginY);
    this.sprite.setScale(this.baseScale);

    const hasFull12 = this.charData.frameCount >= 12;
    if (!hasFull12) {
      if (newState === 'crouch') {
        this.sprite.setScale(this.baseScale, this.baseScale * 0.86);
      } else if (newState === 'hurt') {
        this.sprite.setAngle(-12 * this.facing);
      } else if (newState === 'ko') {
        this.sprite.setOrigin(0.5, 0.58);
        this.sprite.setAngle(-90 * this.facing);
      }
    }

    const aKey = this.charData.id + '_' + newState;
    if (this.scene.anims.exists(aKey)) {
      this.sprite.play(aKey);
    }
  }

  update(dt, keys, opponent) {
    if (!this.alive) {
      this.applyPhysics(dt);
      const koYOffset = (this.charData.frameCount < 12 && this.state === 'ko') ? -42 : 0;
      this.sprite.setPosition(this.x, this.y + koYOffset);
      this.shadow.setPosition(this.x, GROUND_Y);
      this.nameTag.setPosition(this.x, this.y + 6);
      return;
    }

    if (this.specialCooldown > 0) this.specialCooldown--;
    if (this.comboTimer > 0) this.comboTimer--;
    else this.comboCount = 0;
    if (this.invulnerable > 0) this.invulnerable--;

    if (this.hitstun > 0) {
      this.hitstun--;
      if (this.hitstun <= 0 && this.state === 'hurt') {
        this.setState('idle');
        this.canAct = true;
      }
    }

    if (this.blockstun > 0) {
      this.blockstun--;
      if (this.blockstun <= 0 && this.state === 'block') {
        this.setState('idle');
        this.canAct = true;
      }
    }

    // Auto-encarar al oponente
    if (this.canAct && opponent && this.state !== 'hurt' && this.state !== 'ko') {
      if (opponent.x < this.x) {
        this.facing = -1;
        this.sprite.setFlipX(true);
      } else {
        this.facing = 1;
        this.sprite.setFlipX(false);
      }
    }

    if (this.canAct && this.state !== 'hurt' && this.state !== 'ko' && this.state !== 'victory') {
      if (keys && !keys.isCPU) {
        this.handleInput(keys);
      }
    }

    if (this.state === 'punch' || this.state === 'kick' || this.state === 'special') {
      this.stateTimer--;
      if (this.stateTimer <= 0) {
        this.setState('idle');
        this.canAct = true;
      }
    }

    this.applyPhysics(dt);

    this.sprite.setPosition(this.x, this.y);
    const heightAboveGround = Math.max(0, GROUND_Y - this.y);
    const shadowScale = Math.max(0.45, 1 - heightAboveGround / 320);
    this.shadow.setPosition(this.x, GROUND_Y);
    this.shadow.setScale(shadowScale, shadowScale);
    this.nameTag.setPosition(this.x, this.y + 6);
  }

  handleInput(keys) {
    const isAttacking = (this.state === 'punch' || this.state === 'kick' || this.state === 'special');
    if (isAttacking) return;
    const t = keys.touch;

    // Bloqueo
    const blockDown = (keys.block && keys.block.isDown) || (keys.altBlock && keys.altBlock.isDown) || (t && t.block);
    if (blockDown) {
      if (this.state !== 'block') this.setState('block');
      this.vx = 0;
      return;
    } else if (this.state === 'block') {
      this.setState('idle');
    }

    // Agacharse
    const crouchDown = (keys.crouch && keys.crouch.isDown) || (keys.altCrouch && keys.altCrouch.isDown) || (t && t.crouch);
    if (crouchDown && this.grounded) {
      if (this.state !== 'crouch') this.setState('crouch');
      this.vx = 0;
      return;
    } else if (this.state === 'crouch') {
      this.setState('idle');
    }

    // Movimiento lateral
    let moving = false;
    const leftDown = (keys.left && keys.left.isDown) || (keys.altLeft && keys.altLeft.isDown) || (t && t.left);
    const rightDown = (keys.right && keys.right.isDown) || (keys.altRight && keys.altRight.isDown) || (t && t.right);

    if (leftDown) {
      this.vx = -this.walkSpeed;
      moving = true;
    } else if (rightDown) {
      this.vx = this.walkSpeed;
      moving = true;
    } else {
      this.vx = 0;
    }

    // Salto
    const jumpJustDown = (keys.jump && Phaser.Input.Keyboard.JustDown(keys.jump)) ||
                         (keys.altJump && Phaser.Input.Keyboard.JustDown(keys.altJump)) ||
                         (t && t.consume('jumpEdge'));
    if (jumpJustDown && this.grounded) {
      this.vy = this.jumpForce;
      this.grounded = false;
      this.setState('jump');
      AudioManager.playJump();
      this.createDustPuff(this.x, GROUND_Y);
    }

    // Golpes y Ataques
    const punchJustDown = (keys.punch && Phaser.Input.Keyboard.JustDown(keys.punch)) ||
                          (keys.altPunch && Phaser.Input.Keyboard.JustDown(keys.altPunch)) ||
                          (t && t.consume('punchEdge'));
    if (punchJustDown) {
      this.attack('punch');
      return;
    }

    const kickJustDown = (keys.kick && Phaser.Input.Keyboard.JustDown(keys.kick)) ||
                         (keys.altKick && Phaser.Input.Keyboard.JustDown(keys.altKick)) ||
                         (t && t.consume('kickEdge'));
    if (kickJustDown) {
      this.attack('kick');
      return;
    }

    const specialJustDown = (keys.special && Phaser.Input.Keyboard.JustDown(keys.special)) ||
                           (keys.altSpecial && Phaser.Input.Keyboard.JustDown(keys.altSpecial)) ||
                           (t && t.consume('specialEdge'));
    if (specialJustDown && this.specialCooldown <= 0) {
      this.attack('special');
      return;
    }

    if (this.grounded && !isAttacking) {
      if (moving) {
        if (this.state !== 'walk') this.setState('walk');
      } else {
        if (this.state !== 'idle') this.setState('idle');
      }
    }

    if (!this.grounded) {
      if (this.vy < 0 && this.state !== 'jump' && !isAttacking) this.setState('jump');
      else if (this.vy > 0 && this.state !== 'fall' && !isAttacking) this.setState('fall');
    }
  }

  attack(type) {
    const data = ATTACK_DATA[type];
    this.setState(type);
    this.canAct = false;
    this.attackId++;
    this.stateTimer = data.startup + data.active + data.recovery;
    const theme = SPECIAL_THEMES[this.charData.id] || SPECIAL_THEMES.default;

    if (type === 'special') {
      this.specialCooldown = data.cooldown;
      AudioManager.playSpecial();
      this.createSpeedTrail(theme.mid);

      // Destello de carga culinaria + onda expansiva en el luchador
      const fx = this.scene.add.graphics().setDepth(25);
      fx.fillStyle(theme.outer, 0.42);
      fx.fillCircle(this.x + this.facing * 26, this.y - 125, 72);
      fx.fillStyle(theme.core, 0.65);
      fx.fillCircle(this.x + this.facing * 26, this.y - 125, 34);
      fx.lineStyle(3.5, theme.mid, 0.9);
      fx.strokeCircle(this.x + this.facing * 26, this.y - 125, 84);
      this.scene.tweens.add({
        targets: fx, alpha: 0, scaleX: 1.75, scaleY: 1.75, duration: 250,
        onComplete: () => fx.destroy()
      });

      const currentAttackId = this.attackId;
      if (this.scene && typeof this.scene.spawnSpecialAttack === 'function') {
        this.scene.time.delayedCall(75, () => {
          if (this.alive && this.scene && !this.scene.roundOver) {
            this.scene.spawnSpecialAttack(this, currentAttackId);
          }
        });
      }
    } else {
      AudioManager.playAttackSwing(type);
      if (type === 'kick') this.createSpeedTrail(theme.outer);
    }

    this.vx = this.facing * (type === 'special' ? 85 : 110);
  }

  getHitbox() {
    if (this.state !== 'punch' && this.state !== 'kick' && this.state !== 'special') return null;

    const data = ATTACK_DATA[this.state];
    const totalFrames = data.startup + data.active + data.recovery;
    const elapsed = totalFrames - this.stateTimer;

    if (elapsed < data.startup || elapsed >= data.startup + data.active) return null;

    const hbX = this.x + this.facing * 45;
    const hbY = this.state === 'kick' ? this.y - 135 : this.state === 'special' ? this.y - 185 : this.y - 165;
    const hbW = data.range + (this.state === 'special' ? 55 : 32);
    const hbH = this.state === 'special' ? 95 : 65;

    return {
      x: this.facing > 0 ? hbX : hbX - hbW,
      y: hbY,
      w: hbW,
      h: hbH,
      damage: Math.round(data.damage * this.powerMod),
      knockback: data.knockback,
      hitstun: data.hitstun,
      type: this.state,
      attackId: this.attackId,
      weapon: this.charData.weapon,
      theme: SPECIAL_THEMES[this.charData.id] || SPECIAL_THEMES.default
    };
  }

  getHurtbox() {
    const h = this.state === 'crouch' ? 165 : 230;
    return {
      x: this.x - 55,
      y: this.y - h,
      w: 110,
      h: h
    };
  }

  takeDamage(hitbox) {
    if (this.invulnerable > 0) return false;

    if (this.state === 'block') {
      const chipDamage = Math.round(hitbox.damage * 0.15);
      this.health = Math.max(0, this.health - chipDamage);
      this.vx = -this.facing * hitbox.knockback * 0.35;
      this.blockstun = 8;
      this.canAct = false;
      this.scene.cameras.main.shake(70, 0.003);
      AudioManager.playBlock();
      this.createBlockEffect(hitbox);
      return 'blocked';
    }

    const finalDamage = Math.round(hitbox.damage * this.defenseMod);
    this.health = Math.max(0, this.health - finalDamage);

    this.vx = -this.facing * hitbox.knockback;
    this.vy = -160;

    this.hitstun = hitbox.hitstun;
    this.canAct = false;
    this.setState('hurt');
    this.invulnerable = hitbox.hitstun + 4;

    const isHeavy = hitbox.type === 'kick' || hitbox.type === 'special';
    if (hitbox.type === 'special') {
      this.scene.cameras.main.shake(175, 0.013);
      AudioManager.playHitHeavy();
    } else if (hitbox.type === 'kick') {
      this.scene.cameras.main.shake(140, 0.010);
      AudioManager.playHitHeavy();
    } else {
      this.scene.cameras.main.shake(90, 0.006);
      AudioManager.playHitLight();
    }
    if (isHeavy) this.createSpeedTrail(0xFF5533);

    this.sprite.setTint(0xFF3333);
    this.scene.time.delayedCall(120, () => {
      if (this.sprite && this.sprite.active) {
        if (!this.alive) this.sprite.setTint(0x99AACC);
        else this.sprite.clearTint();
      }
    });

    this.createHitEffect(hitbox);

    if (this.health <= 0) {
      this.die();
    }

    return 'hit';
  }

  createDustPuff(x, y) {
    if (!this.scene) return;
    for (let i = -1; i <= 1; i += 2) {
      const puff = this.scene.add.circle(x + i * 18, y - 6, 8 + Math.random() * 5, 0xE8E2D0, 0.36).setDepth(8);
      this.scene.tweens.add({
        targets: puff,
        x: x + i * (36 + Math.random() * 14),
        y: y - (14 + Math.random() * 10),
        scaleX: 1.7,
        scaleY: 1.4,
        alpha: 0,
        duration: 240,
        onComplete: () => puff.destroy()
      });
    }
  }

  createSpeedTrail(tintColor) {
    if (!this.scene || !this.sprite) return;
    for (let i = 1; i <= 2; i++) {
      const ghost = this.scene.add.sprite(
        this.x - this.facing * i * 18,
        this.y,
        this.sprite.texture.key,
        this.sprite.frame ? this.sprite.frame.name : 0
      )
        .setOrigin(0.5, this.baseOriginY)
        .setScale(this.baseScale)
        .setFlipX(this.facing < 0)
        .setTint(tintColor || 0xFFEE88)
        .setAlpha(0.32 - i * 0.09)
        .setDepth(8);
      this.scene.tweens.add({
        targets: ghost,
        alpha: 0,
        x: ghost.x - this.facing * 16,
        duration: 180,
        onComplete: () => ghost.destroy()
      });
    }
  }

  createBlockEffect(hitbox) {
    const bx = this.x + this.facing * 26;
    const by = hitbox ? (hitbox.y + hitbox.h / 2) : (this.y - 135);
    const shield = this.scene.add.graphics().setDepth(30);
    shield.lineStyle(4, 0x66DDFF, 0.95);
    shield.strokeCircle(bx, by, 28);
    shield.fillStyle(0x99EEFF, 0.28);
    shield.fillCircle(bx, by, 26);
    for (let i = 0; i < 6; i++) {
      const ang = (i / 6) * Math.PI * 2;
      shield.lineStyle(2.5, 0xFFFFFF, 0.85);
      shield.beginPath();
      shield.moveTo(bx + Math.cos(ang) * 20, by + Math.sin(ang) * 20);
      shield.lineTo(bx + Math.cos(ang) * 38, by + Math.sin(ang) * 38);
      shield.strokePath();
    }
    this.scene.tweens.add({
      targets: shield,
      alpha: 0, scaleX: 1.45, scaleY: 1.45, duration: 190,
      onComplete: () => shield.destroy()
    });
  }

  createHitEffect(hitbox) {
    const hx = hitbox.x + hitbox.w / 2;
    const hy = hitbox.y + hitbox.h / 2;
    const theme = hitbox.theme || SPECIAL_THEMES.default;
    const style = WEAPON_FX_STYLE[hitbox.weapon] || 'impact';
    const isHeavy = hitbox.type === 'kick' || hitbox.type === 'special';

    const flash = this.scene.add.graphics().setDepth(30);
    flash.fillStyle(0xFFFFFF, 0.95);
    flash.fillCircle(hx, hy, isHeavy ? 26 : 18);
    flash.fillStyle(theme.mid, 0.85);
    flash.fillCircle(hx, hy, isHeavy ? 19 : 13);
    flash.fillStyle(theme.outer, 0.65);
    flash.fillCircle(hx, hy, isHeavy ? 11 : 7);

    // Onda expansiva en golpes fuertes
    if (isHeavy) {
      flash.lineStyle(3.5, theme.mid, 0.9);
      flash.strokeCircle(hx, hy, 34);
    }

    // Personalidad visual según el tipo de arma del atacante
    if (style === 'slash') {
      flash.lineStyle(4, 0xFFFFFF, 0.95);
      flash.beginPath();
      flash.moveTo(hx - 28, hy - 26);
      flash.lineTo(hx + 28, hy + 26);
      flash.strokePath();
      flash.lineStyle(3, theme.mid, 0.9);
      flash.beginPath();
      flash.moveTo(hx - 22, hy + 24);
      flash.lineTo(hx + 26, hy - 22);
      flash.strokePath();
    } else if (style === 'electric') {
      flash.lineStyle(3, theme.core, 0.95);
      for (let b = 0; b < 4; b++) {
        const a = (b / 4) * Math.PI * 2 + 0.4;
        const mx = hx + Math.cos(a) * 18 + (Math.random() * 10 - 5);
        const my = hy + Math.sin(a) * 18 + (Math.random() * 10 - 5);
        flash.beginPath();
        flash.moveTo(hx, hy);
        flash.lineTo(mx, my);
        flash.lineTo(hx + Math.cos(a) * 36, hy + Math.sin(a) * 36);
        flash.strokePath();
      }
    } else if (style === 'flame') {
      for (let f = 0; f < 5; f++) {
        const ang = (f / 5) * Math.PI * 2;
        flash.fillStyle(f % 2 === 0 ? theme.outer : theme.mid, 0.88);
        flash.fillCircle(hx + Math.cos(ang) * 18, hy + Math.sin(ang) * 18, 7);
      }
    }

    const sparkCount = isHeavy ? 9 : 5;
    for (let i = 0; i < sparkCount; i++) {
      const angle = (i / sparkCount) * Math.PI * 2 + Math.random() * 0.4;
      const len = (isHeavy ? 26 : 16) + Math.random() * 20;
      flash.lineStyle(2.5, i % 2 === 0 ? theme.mid : theme.core);
      flash.beginPath();
      flash.moveTo(hx + Math.cos(angle) * 8, hy + Math.sin(angle) * 8);
      flash.lineTo(hx + Math.cos(angle) * len, hy + Math.sin(angle) * len);
      flash.strokePath();
    }

    this.scene.tweens.add({
      targets: flash,
      alpha: 0, scaleX: isHeavy ? 1.8 : 1.45, scaleY: isHeavy ? 1.8 : 1.45, duration: isHeavy ? 250 : 190,
      onComplete: () => flash.destroy()
    });

    // Partículas físicas al recibir golpe
    const pCount = isHeavy ? 8 : 4;
    for (let i = 0; i < pCount; i++) {
      const dot = this.scene.add.circle(
        hx + (Math.random() * 16 - 8),
        hy + (Math.random() * 16 - 8),
        2.5 + Math.random() * 2.5,
        i % 2 === 0 ? theme.mid : 0xFFFFFF,
        0.92
      ).setDepth(31);
      this.scene.tweens.add({
        targets: dot,
        x: dot.x - this.facing * (25 + Math.random() * 45),
        y: dot.y - 24 + Math.random() * 52,
        alpha: 0,
        duration: 240 + Math.random() * 140,
        onComplete: () => dot.destroy()
      });
    }
  }

  clearFX() {
    if (this.victoryTween) {
      this.victoryTween.stop();
      this.victoryTween = null;
    }
    if (this.koStarsEvent) {
      this.koStarsEvent.remove();
      this.koStarsEvent = null;
    }
    if (this.fxItems) {
      this.fxItems.forEach(item => {
        if (item && item.destroy) item.destroy();
      });
      this.fxItems = [];
    }
  }

  die() {
    this.alive = false;
    this.setState('ko');
    this.canAct = false;
    this.vx = -this.facing * 220;
    this.vy = -320;
    this.sprite.setTint(0x99AACC);
    AudioManager.playKOImpact();
    this.scene.cameras.main.shake(260, 0.017);

    // Destello final de K.O. y onda expansiva
    const koFlash = this.scene.add.rectangle(W / 2, H / 2, W, H, 0xFFF2CC, 0.34).setDepth(90);
    this.scene.tweens.add({
      targets: koFlash,
      alpha: 0,
      duration: 240,
      onComplete: () => koFlash.destroy()
    });

    const koWave = this.scene.add.graphics().setDepth(32);
    koWave.lineStyle(6, 0xFFD700, 0.95);
    koWave.strokeCircle(this.x, this.y - 110, 48);
    koWave.lineStyle(4, 0xFF4400, 0.85);
    koWave.strokeCircle(this.x, this.y - 110, 74);
    this.scene.tweens.add({
      targets: koWave,
      alpha: 0, scaleX: 2.3, scaleY: 2.3, duration: 420,
      onComplete: () => koWave.destroy()
    });

    for (let i = 0; i < 16; i++) {
      const ang = (i / 16) * Math.PI * 2;
      const p = this.scene.add.star(this.x, this.y - 110, 5, 4, 9, i % 2 === 0 ? 0xFFD700 : 0xFF5500, 0.95).setDepth(33);
      this.scene.tweens.add({
        targets: p,
        x: this.x + Math.cos(ang) * (95 + Math.random() * 75),
        y: this.y - 110 + Math.sin(ang) * (75 + Math.random() * 65),
        angle: 180 + Math.random() * 180,
        alpha: 0,
        duration: 520 + Math.random() * 220,
        onComplete: () => p.destroy()
      });
    }

    // Cartel flotante de ¡NOCAUT! y estrellas mareadas sobre la cabeza caída
    const koTag = this.scene.add.text(this.x, this.y - 170, '💫 ¡NOCAUT!', {
      fontSize: '22px', fontFamily: 'Impact, Arial Black',
      color: '#FFEE55', stroke: '#990000', strokeThickness: 5
    }).setOrigin(0.5).setDepth(35);
    this.fxItems.push(koTag);
    this.scene.tweens.add({
      targets: koTag,
      y: koTag.y - 45,
      alpha: 0,
      duration: 1200,
      ease: 'Cubic.easeOut'
    });

    const stars = [];
    for (let i = 0; i < 3; i++) {
      const s = this.scene.add.text(this.x, this.y - 80, '★', {
        fontSize: '20px', fontFamily: 'Arial', fontStyle: 'bold',
        color: i % 2 === 0 ? '#FFD700' : '#FFFFFF', stroke: '#000', strokeThickness: 3
      }).setOrigin(0.5).setDepth(34);
      stars.push(s);
      this.fxItems.push(s);
    }
    let ang = 0;
    this.koStarsEvent = this.scene.time.addEvent({
      delay: 32,
      loop: true,
      callback: () => {
        if (!this.sprite || !this.sprite.active) return;
        ang += 0.18;
        const headX = this.x - this.facing * 78;
        const headY = this.y - 62;
        stars.forEach((s, idx) => {
          const a = ang + idx * ((Math.PI * 2) / 3);
          s.setPosition(headX + Math.cos(a) * 32, headY + Math.sin(a) * 10);
        });
      }
    });
  }

  applyPhysics(dt) {
    if (!this.grounded) {
      this.vy += GRAVITY * dt;
    }

    this.x += this.vx * dt;
    this.y += this.vy * dt;

    if (this.y >= GROUND_Y) {
      this.y = GROUND_Y;
      this.vy = 0;
      if (!this.grounded) {
        this.grounded = true;
        AudioManager.playLand();
        this.createDustPuff(this.x, GROUND_Y);
        if (this.state === 'jump' || this.state === 'fall') {
          if (this.alive && this.hitstun <= 0) {
            this.setState('idle');
            this.canAct = true;
          }
        }
      }
    } else {
      this.grounded = false;
    }

    if (this.x < STAGE_LEFT) this.x = STAGE_LEFT;
    if (this.x > STAGE_RIGHT) this.x = STAGE_RIGHT;

    if (this.grounded && this.state !== 'walk') {
      this.vx *= 0.84;
      if (Math.abs(this.vx) < 5) this.vx = 0;
    }
  }

  setVictory() {
    this.setState('victory');
    this.canAct = false;
    this.vx = 0;
    const theme = SPECIAL_THEMES[this.charData.id] || SPECIAL_THEMES.default;

    // Salto alegre de celebración
    this.victoryTween = this.scene.tweens.add({
      targets: this.sprite,
      y: this.y - 16,
      duration: 240,
      yoyo: true,
      repeat: 3,
      ease: 'Sine.easeOut'
    });

    // Frase de victoria sobre el luchador
    const quoteBox = this.scene.add.text(this.x, this.y - 295, `🏆 "${this.charData.quote}"`, {
      fontSize: '14px', fontFamily: 'Arial', fontStyle: 'bold',
      color: '#FFF8CC', backgroundColor: '#1a1026',
      padding: { x: 10, y: 5 },
      stroke: '#000', strokeThickness: 3,
      wordWrap: { width: 240 }, align: 'center'
    }).setOrigin(0.5, 1).setDepth(36);
    this.fxItems.push(quoteBox);

    // Chispas y confeti culinario alrededor del ganador
    const colors = [0xFFD700, theme.mid, theme.outer, 0xFFFFFF, 0x66EEFF];
    for (let i = 0; i < 18; i++) {
      const px = this.x + (Math.random() * 140 - 70);
      const py = this.y - 120 - Math.random() * 120;
      const dot = this.scene.add.star(px, py, 5, 4, 8, colors[i % colors.length], 0.95).setDepth(33);
      this.fxItems.push(dot);
      this.scene.tweens.add({
        targets: dot,
        x: px + (Math.random() * 140 - 70),
        y: py - (50 + Math.random() * 90),
        angle: 180 + Math.random() * 180,
        alpha: 0,
        duration: 950 + Math.random() * 550,
        ease: 'Cubic.easeOut'
      });
    }
  }

  reset(x) {
    this.clearFX();
    this.x = x;
    this.y = GROUND_Y;
    this.vx = 0;
    this.vy = 0;
    this.health = this.maxHealth;
    this.state = 'idle';
    this.stateTimer = 0;
    this.attackId = 0;
    this.grounded = true;
    this.specialCooldown = 0;
    this.comboCount = 0;
    this.comboTimer = 0;
    this.hitstun = 0;
    this.blockstun = 0;
    this.invulnerable = 0;
    this.alive = true;
    this.canAct = true;
    this.sprite.clearTint();
    this.sprite.setAngle(0);
    this.sprite.setOrigin(0.5, this.baseOriginY);
    this.sprite.setScale(this.baseScale);
    this.sprite.setPosition(this.x, this.y);
    this.shadow.setPosition(this.x, GROUND_Y).setScale(1);
    this.setState('idle');
  }

  destroy() {
    this.clearFX();
    if (this.sprite) this.sprite.destroy();
    if (this.shadow) this.shadow.destroy();
    if (this.nameTag) this.nameTag.destroy();
  }
}

// ────────────────────────────────────────────
//  SECCIÓN 8 — ESCENA 1: BOOT SCENE
// ────────────────────────────────────────────
class BootScene extends Phaser.Scene {
  constructor() { super({ key: 'Boot' }); }

  preload() {
    const bar = this.add.graphics();
    const box = this.add.graphics();
    box.fillStyle(0x222222, 0.8);
    box.fillRect(W / 2 - 180, H / 2 - 15, 360, 30);

    const txt = this.add.text(W / 2, H / 2 - 45, 'PREPARANDO LA COCINA...', {
      fontSize: '22px', fontFamily: 'Arial', fontStyle: 'bold', color: '#FFD700'
    }).setOrigin(0.5);

    // Cargar retratos reales y sprite sheets ilustrados de los personajes
    const assetV = '?v=20261207k';
    AudioManager.preloadAssistClips(assetV);
    CHARACTERS.forEach(c => {
      this.load.image('portrait_' + c.id, c.portrait + assetV);
      if (c.spriteReady && c.spriteSheet) {
        this.load.spritesheet('fighter_' + c.id, c.spriteSheet + assetV, {
          frameWidth: FW,
          frameHeight: FH
        });
      }
    });

    // Presentadora animada María Luisa Godoy
    this.load.spritesheet('presenter_maria_luisa', 'assets/presenters/maria_luisa_sheet.png' + assetV, {
      frameWidth: FW,
      frameHeight: FH
    });

    // Cargar retratos de los chefs invitados
    Object.keys(CHEFS_PANEL).forEach(k => {
      this.load.image('judge_' + k, CHEFS_PANEL[k].portrait + assetV);
    });

    // Cargar escenarios
    STAGES.forEach(s => {
      this.load.image(s.id, s.file);
    });
  }

  create() {
    // Registrar animaciones a partir de los sprite sheets PNG cargados
    CHARACTERS.forEach(c => {
      createFighterAnimations(this, c);
    });

    // Al ingresar se muestra directamente el Menú Principal
    this.scene.start('MainMenu');
  }
}

// ────────────────────────────────────────────
//  SECCIÓN 9 — ESCENA 2: PORTADA (TITLE)
// ────────────────────────────────────────────
class TitleScene extends Phaser.Scene {
  constructor() { super({ key: 'Title' }); }

  create() {
    // Fondo temático con fuego
    this.add.image(W / 2, H / 2, 'stage_fire').setTint(0x444455);

    const fireGfx = this.add.graphics();
    for (let i = 0; i < 90; i++) {
      const alpha = (1 - i / 90) * 0.35;
      fireGfx.fillStyle(0xFF3300, alpha);
      fireGfx.fillRect(0, H - i * 3, W, 3);
    }

    // Placa del Logotipo Culinario
    const py = H * 0.33;
    const plate = this.add.graphics();
    plate.fillStyle(0x991100, 0.95);
    plate.fillRoundedRect(W / 2 - 320, py - 85, 640, 170, 24);
    plate.lineStyle(5, 0xFFD700);
    plate.strokeRoundedRect(W / 2 - 320, py - 85, 640, 170, 24);

    const masterT = this.add.text(W / 2, py - 30, 'MASTER', {
      fontSize: '76px', fontFamily: 'Impact, Arial Black',
      color: '#FFFFFF', stroke: '#000000', strokeThickness: 8
    }).setOrigin(0.5);

    const chillT = this.add.text(W / 2, py + 38, 'CHILL', {
      fontSize: '84px', fontFamily: 'Impact, Arial Black',
      color: '#FFD700', stroke: '#AA1100', strokeThickness: 10
    }).setOrigin(0.5);

    this.add.text(W / 2, py + 92, '⭐ EL CAOS ESTÁ SERVIDO ⭐', {
      fontSize: '19px', fontFamily: 'Arial', fontStyle: 'bold',
      color: '#FFF', stroke: '#000', strokeThickness: 4
    }).setOrigin(0.5);

    // Texto parpadeante de entrada
    const startBtn = this.add.text(W / 2, H * 0.72, '— PRESIONA ENTER O HAZ CLICK PARA ENTRAR —', {
      fontSize: '22px', fontFamily: 'Arial', fontStyle: 'bold',
      color: '#FFFFFF', stroke: '#000', strokeThickness: 5
    }).setOrigin(0.5).setInteractive({ useHandCursor: true });

    this.tweens.add({
      targets: startBtn, alpha: 0.25, duration: 600, yoyo: true, repeat: -1
    });

    const proceed = () => {
      AudioManager.unlock();
      AudioManager.playMenuConfirm();
      AudioManager.playMusic('menu');
      this.scene.start('MainMenu');
    };
    this.input.keyboard.on('keydown-ENTER', proceed);
    this.input.keyboard.on('keydown-SPACE', proceed);
    startBtn.on('pointerdown', proceed);
    this.input.on('pointerdown', proceed);
  }
}

// ────────────────────────────────────────────
//  SECCIÓN 10 — ESCENA 3: MENÚ PRINCIPAL
// ────────────────────────────────────────────
class MainMenuScene extends Phaser.Scene {
  constructor() { super({ key: 'MainMenu' }); }

  create() {
    this.add.image(W / 2, H / 2, 'stage_kitchen').setTint(0x2a2a3a);
    this.activeModal = null;
    AudioManager.playMusic('menu');

    const headerPlate = this.add.graphics();
    headerPlate.fillStyle(0x110c1a, 0.92);
    headerPlate.fillRoundedRect(W / 2 - 260, 34, 520, 128, 18);
    headerPlate.lineStyle(3.5, 0xFFD700);
    headerPlate.strokeRoundedRect(W / 2 - 260, 34, 520, 128, 18);

    this.add.text(W / 2, 80, 'MASTER-CHILL', {
      fontSize: '58px', fontFamily: 'Impact, Arial Black',
      color: '#FFD700', stroke: '#CC1100', strokeThickness: 8
    }).setOrigin(0.5);

    this.add.text(W / 2, 134, '⭐ EL CAOS ESTÁ SERVIDO ⭐ · DESAFÍO 1P vs CPU', {
      fontSize: '16px', fontFamily: 'Arial', fontStyle: 'bold',
      color: '#FFF', stroke: '#000', strokeThickness: 4
    }).setOrigin(0.5);

    // Controles rápidos de audio en esquina superior derecha
    this.createQuickAudioBar();

    // Aviso visible para desbloquear audio cuando el navegador requiere interacción previa
    const audioReady = AudioManager.unlocked && AudioManager.ctx && AudioManager.ctx.state === 'running';
    if (!audioReady && AudioManager.musicEnabled) {
      this.audioHintBanner = this.add.text(W / 2, H - 102, '🔊 TOCA O HAZ CLICK EN LA PANTALLA PARA ACTIVAR EL AUDIO', {
        fontSize: '13.5px', fontFamily: 'Arial', fontStyle: 'bold',
        color: '#06181c', backgroundColor: '#66FFEE', padding: { x: 14, y: 5 }
      }).setOrigin(0.5).setDepth(30).setInteractive({ useHandCursor: true });

      const unlockHint = () => {
        AudioManager.unlock();
        AudioManager.playMusic('menu');
        this.hideAudioHint();
      };
      this.audioHintBanner.on('pointerdown', unlockHint);
      this.input.once('pointerdown', unlockHint);
      this.input.keyboard.once('keydown', unlockHint);
    }

    // Opciones del Menú (Modo único 1P vs CPU)
    const options = [
      { text: '🔥  ¡A COCINAR! (1P vs CPU)', scene: 'CharSelect' },
      { text: '📖  CÓMO JUGAR / CONTROLES', action: 'controls' },
      { text: '🔊  AUDIO Y VOLUMEN', action: 'audio' },
      { text: '🏆  CRÉDITOS Y PARODIA', action: 'credits' }
    ];

    const startY = 216;
    options.forEach((opt, idx) => {
      const y = startY + idx * 78;

      const bg = this.add.graphics();
      bg.fillStyle(idx === 0 ? 0x661100 : 0x1a1a2e, 0.9);
      bg.fillRoundedRect(W / 2 - 260, y - 26, 520, 56, 14);
      bg.lineStyle(3, 0xFFD700);
      bg.strokeRoundedRect(W / 2 - 260, y - 26, 520, 56, 14);

      const btn = this.add.text(W / 2, y + 2, opt.text, {
        fontSize: '22px', fontFamily: 'Arial', fontStyle: 'bold', color: '#FFF'
      }).setOrigin(0.5).setInteractive({ useHandCursor: true });

      btn.on('pointerover', () => {
        btn.setColor('#FFD700');
        btn.setScale(1.05);
        AudioManager.playMenuMove();
      });
      btn.on('pointerout', () => {
        btn.setColor('#FFF');
        btn.setScale(1);
      });

      btn.on('pointerdown', () => {
        if (this.activeModal) return;
        AudioManager.playMenuConfirm();
        if (opt.scene) this.scene.start(opt.scene, { cpuMode: true });
        else if (opt.action === 'controls') this.showControlsModal();
        else if (opt.action === 'audio') this.showAudioModal();
        else if (opt.action === 'credits') this.showCreditsModal();
      });
    });

    this.add.text(W / 2, H - 55, 'Presiona ENTER para elegir tu chef y enfrentar a un rival CPU aleatorio', {
      fontSize: '15px', fontFamily: 'Arial', color: '#DDDDDD', stroke: '#000', strokeThickness: 3
    }).setOrigin(0.5);

    this.input.keyboard.on('keydown-ENTER', () => {
      if (this.activeModal) {
        this.closeModal();
        return;
      }
      AudioManager.playMenuConfirm();
      this.scene.start('CharSelect', { cpuMode: true });
    });

    this.input.keyboard.on('keydown-ESC', () => {
      this.closeModal();
    });
  }

  hideAudioHint() {
    if (!this.audioHintBanner || this.audioHintBanner._hiding) return;
    this.audioHintBanner._hiding = true;
    const banner = this.audioHintBanner;
    this.tweens.add({
      targets: banner, alpha: 0, duration: 220,
      onComplete: () => {
        if (banner && banner.destroy) banner.destroy();
        if (this.audioHintBanner === banner) this.audioHintBanner = null;
      }
    });
  }

  update() {
    if (this.audioHintBanner && AudioManager.unlocked) {
      this.hideAudioHint();
    }
  }

  createQuickAudioBar() {
    this.quickMusicBtn = this.add.text(W - 165, 28, '', {
      fontSize: '13px', fontFamily: 'Arial', fontStyle: 'bold',
      color: '#FFF', backgroundColor: '#1b1d30', padding: { x: 10, y: 6 }
    }).setOrigin(0.5).setDepth(20).setInteractive({ useHandCursor: true });

    this.quickSfxBtn = this.add.text(W - 65, 28, '', {
      fontSize: '13px', fontFamily: 'Arial', fontStyle: 'bold',
      color: '#FFF', backgroundColor: '#1b1d30', padding: { x: 10, y: 6 }
    }).setOrigin(0.5).setDepth(20).setInteractive({ useHandCursor: true });

    const refresh = () => {
      this.quickMusicBtn.setText(AudioManager.musicEnabled ? '🎵 MÚS: ON' : '🎵 MÚS: OFF');
      this.quickMusicBtn.setBackgroundColor(AudioManager.musicEnabled ? '#1b4a2e' : '#3a1a22');
      this.quickSfxBtn.setText(AudioManager.sfxEnabled ? '🔊 SFX: ON' : '🔇 SFX: OFF');
      this.quickSfxBtn.setBackgroundColor(AudioManager.sfxEnabled ? '#1b4a2e' : '#3a1a22');
    };
    this.refreshQuickAudio = refresh;
    refresh();

    this.quickMusicBtn.on('pointerdown', () => {
      AudioManager.unlock();
      AudioManager.setMusicEnabled(!AudioManager.musicEnabled);
      AudioManager.playMenuConfirm();
      refresh();
    });
    this.quickSfxBtn.on('pointerdown', () => {
      AudioManager.unlock();
      AudioManager.setSfxEnabled(!AudioManager.sfxEnabled);
      if (AudioManager.sfxEnabled) AudioManager.playMenuConfirm();
      refresh();
    });
  }

  showAudioModal() {
    this.closeModal();
    const modal = this.add.container(W / 2, H / 2).setDepth(100);
    this.activeModal = modal;

    const bg = this.add.graphics();
    bg.fillStyle(0x0a0a1a, 0.96);
    bg.fillRoundedRect(-360, -210, 720, 420, 20);
    bg.lineStyle(4, 0xFFD700);
    bg.strokeRoundedRect(-360, -210, 720, 420, 20);
    modal.add(bg);

    modal.add(this.add.text(0, -165, '🔊 CONFIGURACIÓN DE AUDIO', {
      fontSize: '26px', fontFamily: 'Arial', fontStyle: 'bold', color: '#FFD700'
    }).setOrigin(0.5));

    const musStateTxt = this.add.text(-260, -75, '', { fontSize: '18px', fontFamily: 'Arial', fontStyle: 'bold', color: '#FFF' }).setOrigin(0, 0.5);
    const musBarTxt = this.add.text(-260, -35, '', { fontSize: '17px', fontFamily: 'monospace', color: '#66EEFF' }).setOrigin(0, 0.5);
    const sfxStateTxt = this.add.text(-260, 40, '', { fontSize: '18px', fontFamily: 'Arial', fontStyle: 'bold', color: '#FFF' }).setOrigin(0, 0.5);
    const sfxBarTxt = this.add.text(-260, 80, '', { fontSize: '17px', fontFamily: 'monospace', color: '#FFCC44' }).setOrigin(0, 0.5);
    modal.add([musStateTxt, musBarTxt, sfxStateTxt, sfxBarTxt]);

    const mkBtn = (x, y, label, col, onClick) => {
      const b = this.add.text(x, y, label, {
        fontSize: '16px', fontFamily: 'Arial', fontStyle: 'bold', color: '#FFF',
        backgroundColor: col, padding: { x: 14, y: 7 }
      }).setOrigin(0.5).setInteractive({ useHandCursor: true });
      b.on('pointerdown', onClick);
      modal.add(b);
      return b;
    };

    const refreshModal = () => {
      const mPct = Math.round(AudioManager.musicVolume * 10);
      const sPct = Math.round(AudioManager.sfxVolume * 10);
      musStateTxt.setText(`🎵 MÚSICA: ${AudioManager.musicEnabled ? 'ACTIVADA' : 'DESACTIVADA'}`);
      musBarTxt.setText(`Volumen: [${'█'.repeat(mPct)}${'░'.repeat(10 - mPct)}] ${mPct * 10}%`);
      sfxStateTxt.setText(`💥 EFECTOS (SFX): ${AudioManager.sfxEnabled ? 'ACTIVADOS' : 'DESACTIVADOS'}`);
      sfxBarTxt.setText(`Volumen: [${'█'.repeat(sPct)}${'░'.repeat(10 - sPct)}] ${sPct * 10}%`);
      if (this.refreshQuickAudio) this.refreshQuickAudio();
    };

    mkBtn(195, -75, 'ON / OFF', '#225588', () => {
      AudioManager.unlock();
      AudioManager.setMusicEnabled(!AudioManager.musicEnabled);
      AudioManager.playMenuConfirm();
      refreshModal();
    });
    mkBtn(145, -35, '  -  ', '#333a55', () => {
      AudioManager.setMusicVolume(AudioManager.musicVolume - 0.1);
      AudioManager.playMenuMove();
      refreshModal();
    });
    mkBtn(235, -35, '  +  ', '#333a55', () => {
      AudioManager.setMusicVolume(AudioManager.musicVolume + 0.1);
      AudioManager.playMenuMove();
      refreshModal();
    });

    mkBtn(195, 40, 'ON / OFF', '#225588', () => {
      AudioManager.unlock();
      AudioManager.setSfxEnabled(!AudioManager.sfxEnabled);
      if (AudioManager.sfxEnabled) AudioManager.playMenuConfirm();
      refreshModal();
    });
    mkBtn(145, 80, '  -  ', '#333a55', () => {
      AudioManager.setSfxVolume(AudioManager.sfxVolume - 0.1);
      AudioManager.playHitLight();
      refreshModal();
    });
    mkBtn(235, 80, '  +  ', '#333a55', () => {
      AudioManager.setSfxVolume(AudioManager.sfxVolume + 0.1);
      AudioManager.playHitLight();
      refreshModal();
    });

    refreshModal();

    const closeBtn = this.add.text(0, 160, '✕ CERRAR [ESC / Click]', {
      fontSize: '18px', fontFamily: 'Arial', fontStyle: 'bold', color: '#FFF',
      backgroundColor: '#CC2200', padding: { x: 20, y: 8 }
    }).setOrigin(0.5).setInteractive({ useHandCursor: true });
    closeBtn.on('pointerdown', () => {
      AudioManager.playMenuBack();
      this.closeModal();
    });
    modal.add(closeBtn);
  }

  closeModal() {
    if (this.activeModal) {
      this.activeModal.destroy();
      this.activeModal = null;
    }
  }

  showControlsModal() {
    this.closeModal();
    const modal = this.add.container(W / 2, H / 2).setDepth(100);
    this.activeModal = modal;

    const bg = this.add.graphics();
    bg.fillStyle(0x0a0a1a, 0.96);
    bg.fillRoundedRect(-380, -220, 760, 440, 20);
    bg.lineStyle(4, 0xFFD700);
    bg.strokeRoundedRect(-380, -220, 760, 440, 20);
    modal.add(bg);

    const title = this.add.text(0, -175, 'CONTROLES (1 JUGADOR vs CPU)', {
      fontSize: '26px', fontFamily: 'Arial', fontStyle: 'bold', color: '#FFD700'
    }).setOrigin(0.5);
    modal.add(title);

    const moveTxt = this.add.text(-185, -18,
      'TECLADO (PC / MAC):\n' +
      '• Mover: A / D  o  ← / →\n' +
      '• Saltar: W / ↑   • Agacharse: S / ↓\n\n' +
      'CELULAR / TABLET (TÁCTIL):\n' +
      '• Botones táctiles automáticos en pelea\n' +
      '• También puedes activar "👆 TÁCTIL"',
      { fontSize: '14px', fontFamily: 'Arial', color: '#66BBFF', lineSpacing: 7 }
    ).setOrigin(0.5);
    modal.add(moveTxt);

    const atkTxt = this.add.text(185, -18,
      'COMBATE Y PODERES:\n' +
      '• Golpe rápido: F / J  (Botón 👊)\n' +
      '• Patada fuerte: G / K  (Botón 🦶)\n' +
      '• Bloquear: H / L  (Botón 🛡️)\n' +
      '• SUPERATAQUE: R / U  (Botón ⚡)\n' +
      '• ¡PEDIR AYUDA! (si pierdes): E / Click\n\n' +
      '¡La CPU también llama ayuda al perder!',
      { fontSize: '14px', fontFamily: 'Arial', color: '#FFCC66', lineSpacing: 7 }
    ).setOrigin(0.5);
    modal.add(atkTxt);

    const closeBtn = this.add.text(0, 165, '✕ CERRAR [ESC / Click]', {
      fontSize: '18px', fontFamily: 'Arial', fontStyle: 'bold', color: '#FFF',
      backgroundColor: '#CC2200', padding: { x: 20, y: 8 }
    }).setOrigin(0.5).setInteractive({ useHandCursor: true });
    closeBtn.on('pointerdown', () => this.closeModal());
    modal.add(closeBtn);
  }

  showCreditsModal() {
    this.closeModal();
    const modal = this.add.container(W / 2, H / 2).setDepth(100);
    this.activeModal = modal;

    const bg = this.add.graphics();
    bg.fillStyle(0x0a0a1a, 0.96);
    bg.fillRoundedRect(-360, -180, 720, 360, 20);
    bg.lineStyle(4, 0xFFD700);
    bg.strokeRoundedRect(-360, -180, 720, 360, 20);
    modal.add(bg);

    const title = this.add.text(0, -130, 'MASTER-CHILL', {
      fontSize: '28px', fontFamily: 'Arial', fontStyle: 'bold', color: '#FFD700'
    }).setOrigin(0.5);
    modal.add(title);

    const desc = this.add.text(0, -10,
      'Proyecto independiente de parodia y homenaje al universo\n' +
      'de la cocina televisiva chilena.\n\n' +
      'Desarrollado con Phaser 3, HTML5 y JavaScript.\n' +
      'No oficial ni afiliado a ningún canal de televisión.\n\n' +
      '¡Que no se te queme el plato!',
      { fontSize: '16px', fontFamily: 'Arial', color: '#EEE', align: 'center', lineSpacing: 6 }
    ).setOrigin(0.5);
    modal.add(desc);

    const closeBtn = this.add.text(0, 130, '✕ CERRAR [ESC / Click]', {
      fontSize: '18px', fontFamily: 'Arial', fontStyle: 'bold', color: '#FFF',
      backgroundColor: '#225588', padding: { x: 20, y: 8 }
    }).setOrigin(0.5).setInteractive({ useHandCursor: true });
    closeBtn.on('pointerdown', () => this.closeModal());
    modal.add(closeBtn);
  }
}

// ────────────────────────────────────────────
//  SECCIÓN 11 — ESCENA 4: SELECCIÓN DE PERSONAJES
// ────────────────────────────────────────────
class CharSelectScene extends Phaser.Scene {
  constructor() { super({ key: 'CharSelect' }); }

  init() {
    this.cpuMode = true;
  }

  create() {
    AudioManager.playMusic('menu');
    // Fondo temático de cocina en llamas con viñeta cálida y brasas animadas
    this.add.image(W / 2, H / 2, 'stage_fire').setTint(0x554455);
    const backdrop = this.add.graphics();
    backdrop.fillStyle(0x120818, 0.62);
    backdrop.fillRect(0, 0, W, H);
    backdrop.fillStyle(0xAA2200, 0.14);
    backdrop.fillRect(0, H - 220, W, 220);

    this.time.addEvent({
      delay: 160,
      loop: true,
      callback: () => {
        const ex = 40 + Math.random() * (W - 80);
        const ember = this.add.circle(ex, H - 10, 2 + Math.random() * 3, Math.random() < 0.5 ? 0xFFCC33 : 0xFF5500, 0.85).setDepth(1);
        this.tweens.add({
          targets: ember,
          y: 120 + Math.random() * 260,
          x: ex + (Math.random() * 70 - 35),
          alpha: 0,
          duration: 1600 + Math.random() * 900,
          onComplete: () => ember.destroy()
        });
      }
    });

    this.confirmed = false;

    // Placa de título estilo arcade Master-Chill
    const titleBanner = this.add.graphics().setDepth(3);
    titleBanner.fillStyle(0x881100, 0.92);
    titleBanner.fillRoundedRect(W / 2 - 280, 10, 560, 48, 14);
    titleBanner.lineStyle(3, 0xFFD700);
    titleBanner.strokeRoundedRect(W / 2 - 280, 10, 560, 48, 14);

    this.add.text(W / 2, 34, '🔥 ELIGE TU LUCHADOR · 1P vs CPU 🔥', {
      fontSize: '27px', fontFamily: 'Impact, Arial Black',
      color: '#FFD700', stroke: '#000', strokeThickness: 5
    }).setOrigin(0.5).setDepth(4);

    // Leyenda de las 3 categorías del universo Master-Chill
    const catPills = [
      { x: W / 2 - 315, w: 195, text: '🔥 CONCURSANTES (16)', bg: 0x1b2b4d, border: 0x66BBFF, col: '#99DDFF' },
      { x: W / 2 + 10,  w: 365, text: '🎙 PRESENTADORES – LIACT MASTERCHEF (Yuhui · Fran)', bg: 0x102f36, border: 0x00EECC, col: '#66FFEE' },
      { x: W / 2 + 315, w: 195, text: '★ CHEFS (Juanma · Yann · Fernanda)', bg: 0x38280b, border: 0xFFD700, col: '#FFD700' }
    ];
    catPills.forEach(p => {
      const g = this.add.graphics().setDepth(3);
      g.fillStyle(p.bg, 0.92);
      g.fillRoundedRect(p.x - p.w / 2, 66, p.w, 24, 8);
      g.lineStyle(1.8, p.border, 0.9);
      g.strokeRoundedRect(p.x - p.w / 2, 66, p.w, 24, 8);
      this.add.text(p.x, 78, p.text, {
        fontSize: '10.5px', fontFamily: 'Arial', fontStyle: 'bold', color: p.col
      }).setOrigin(0.5).setDepth(4);
    });

    this.p1Choice = 0; // Don Hugo

    // Cuadrícula de personajes (3 filas x 7 columnas = 21 luchadores)
    this.cards = [];
    const cols = 7;
    const cardW = 114, cardH = 116;
    const gapX = 12, gapY = 12;
    const startX = W / 2 - (cols * cardW + (cols - 1) * gapX) / 2 + cardW / 2;
    const startY = 154;
    this.gridCols = cols;
    this.cardW = cardW;
    this.cardH = cardH;

    for (let i = 0; i < CHARACTERS.length; i++) {
      const charObj = CHARACTERS[i];
      const theme = SPECIAL_THEMES[charObj.id] || SPECIAL_THEMES.default;
      const col = i % cols;
      const row = Math.floor(i / cols);
      const cx = startX + col * (cardW + gapX);
      const cy = startY + row * (cardH + gapY);

      const card = this.add.container(cx, cy).setDepth(5);

      const bg = this.add.graphics();
      card.add(bg);

      // Medallón colorido detrás del retrato centrado
      const badgeSize = 64;
      const badgeBg = this.add.graphics();
      badgeBg.fillStyle(charObj.isPresenterLiact ? 0x0d262e : 0x161428, 0.96);
      badgeBg.fillRoundedRect(-badgeSize / 2, -16 - badgeSize / 2, badgeSize, badgeSize, 14);
      badgeBg.fillStyle(charObj.isPresenterLiact ? 0x00EECC : theme.outer, 0.28);
      badgeBg.fillRoundedRect(-badgeSize / 2, -16 - badgeSize / 2, badgeSize, badgeSize, 14);
      badgeBg.fillStyle(theme.mid, 0.22);
      badgeBg.fillCircle(0, -16, 24);
      card.add(badgeBg);

      // Retrato centrado
      const portrait = this.add.image(0, -16, 'portrait_' + charObj.id);
      portrait.setDisplaySize(badgeSize - 2, badgeSize - 2);
      if (!charObj.spriteReady) portrait.setAlpha(0.35);
      card.add(portrait);

      // Marco brillante del medallón sobre el borde inferior del busto
      const badgeFrame = this.add.graphics();
      const frameCol = charObj.isPresenterLiact ? 0x00EECC : (charObj.isChefMaster ? 0xFFD700 : theme.mid);
      badgeFrame.lineStyle(2.5, frameCol, 0.95);
      badgeFrame.strokeRoundedRect(-badgeSize / 2, -16 - badgeSize / 2, badgeSize, badgeSize, 14);
      card.add(badgeFrame);

      if (charObj.isChefMaster) {
        const jTag = this.add.text(0, -49, '★ CHEF', {
          fontSize: '8.5px', fontFamily: 'Arial', fontStyle: 'bold',
          color: '#111111', backgroundColor: '#FFD700', padding: { x: 4, y: 1 }
        }).setOrigin(0.5);
        card.add(jTag);
      } else if (charObj.isPresenterLiact) {
        const lTag = this.add.text(0, -49, '🎙 LIACT MASTERCHEF', {
          fontSize: '7.2px', fontFamily: 'Arial', fontStyle: 'bold',
          color: '#06181c', backgroundColor: '#00EECC', padding: { x: 3, y: 1 }
        }).setOrigin(0.5);
        card.add(lTag);
      }

      // Nombre
      const nameTxt = this.add.text(0, 29, charObj.name, {
        fontSize: charObj.name.length > 14 ? '9.5px' : '11.5px',
        fontFamily: 'Arial', fontStyle: 'bold',
        color: charObj.spriteReady ? '#FFFFFF' : '#777777',
        stroke: '#000', strokeThickness: 2.5,
        align: 'center',
        wordWrap: { width: cardW - 8 }
      }).setOrigin(0.5);
      card.add(nameTxt);

      // Título / Subtítulo
      const subLabel = charObj.spriteReady
        ? (charObj.isPresenterLiact ? 'PRESENTADOR' : charObj.title)
        : '⏳ SPRITE PENDIENTE';
      const titleTxt = this.add.text(0, 46, subLabel, {
        fontSize: '7.8px', fontFamily: 'Arial', fontStyle: charObj.isPresenterLiact ? 'bold' : 'normal',
        color: charObj.isPresenterLiact ? '#66FFEE' : (charObj.spriteReady ? '#FFD999' : '#FFAA44'),
        align: 'center',
        wordWrap: { width: cardW - 10 }
      }).setOrigin(0.5);
      card.add(titleTxt);

      card.setSize(cardW, cardH);
      if (charObj.spriteReady) {
        card.setInteractive({ useHandCursor: true });
        const idx = i;
        card.on('pointerdown', () => {
          this.p1Choice = idx;
          AudioManager.playMenuMove();
          this.updateDisplay();
        });
      }

      this.cards.push({ container: card, bg, cx, cy, theme });
    }

    // Indicador P1
    this.p1Badge = this.add.text(0, 0, '★ TÚ (P1) ★', {
      fontSize: '10.5px', fontFamily: 'Arial', fontStyle: 'bold',
      color: '#111', backgroundColor: '#FFD700', padding: { x: 6, y: 1 }
    }).setOrigin(0.5, 1).setDepth(20);

    // Paneles inferiores coloridos (P1 y CPU)
    const p1Panel = this.add.graphics().setDepth(3);
    p1Panel.fillStyle(0x0f1b33, 0.9);
    p1Panel.fillRoundedRect(48, H - 150, 340, 118, 14);
    p1Panel.lineStyle(2.5, 0x3399FF);
    p1Panel.strokeRoundedRect(48, H - 150, 340, 118, 14);

    this.p1InfoPortrait = this.add.image(102, H - 91, 'portrait_' + CHARACTERS[0].id)
      .setDisplaySize(82, 82).setDepth(4);
    const p1PFrame = this.add.graphics().setDepth(5);
    p1PFrame.lineStyle(2.5, 0x66BBFF);
    p1PFrame.strokeRoundedRect(102 - 42, H - 91 - 42, 84, 84, 12);

    this.p1Info = this.add.text(156, H - 144, '', {
      fontSize: '12px', fontFamily: 'Arial', fontStyle: 'bold',
      color: '#99DDFF', stroke: '#000', strokeThickness: 2.5, lineSpacing: 1,
      wordWrap: { width: 224 }
    }).setOrigin(0, 0).setDepth(4);

    const p2Panel = this.add.graphics().setDepth(3);
    p2Panel.fillStyle(0x2d1018, 0.9);
    p2Panel.fillRoundedRect(W - 388, H - 150, 340, 118, 14);
    p2Panel.lineStyle(2.5, 0xFF5544);
    p2Panel.strokeRoundedRect(W - 388, H - 150, 340, 118, 14);

    this.p2Info = this.add.text(W - 218, H - 91,
      'RIVAL CPU\n' +
      '🎲 SELECCIÓN ALEATORIA\n' +
      'Se sorteará un rival al confirmar tu chef',
      {
        fontSize: '14px', fontFamily: 'Arial', fontStyle: 'bold',
        color: '#FF9988', stroke: '#000', strokeThickness: 3, align: 'center', lineSpacing: 5,
        wordWrap: { width: 310 }
      }
    ).setOrigin(0.5, 0.5).setDepth(4);

    // Botón de Inicio / Selección de Escenario
    this.fightBtn = this.add.text(W / 2, H - 91, '⚔️ ¡ELEGIR ESCENARIO!\n[ENTER]', {
      fontSize: '22px', fontFamily: 'Impact, Arial Black',
      color: '#FFF', backgroundColor: '#CC2200', padding: { x: 24, y: 12 }, align: 'center'
    }).setOrigin(0.5).setDepth(5).setInteractive({ useHandCursor: true });

    this.fightBtn.on('pointerover', () => this.fightBtn.setScale(1.06));
    this.fightBtn.on('pointerout', () => this.fightBtn.setScale(1));
    this.fightBtn.on('pointerdown', () => this.goToStageSelect());

    // Botón Volver
    const backBtn = this.add.text(78, 34, '← MENÚ', {
      fontSize: '15px', fontFamily: 'Arial', fontStyle: 'bold',
      color: '#FFF', backgroundColor: '#22223a', padding: { x: 10, y: 6 }
    }).setOrigin(0.5).setDepth(5).setInteractive({ useHandCursor: true });
    backBtn.on('pointerdown', () => {
      AudioManager.playMenuBack();
      this.scene.start('MainMenu');
    });

    // Configuración de teclado unificada (WASD y Flechas)
    const moveLeft = () => {
      this.p1Choice = this.nextReadyChoice(this.p1Choice, -1);
      AudioManager.playMenuMove();
      this.updateDisplay();
    };
    const moveRight = () => {
      this.p1Choice = this.nextReadyChoice(this.p1Choice, 1);
      AudioManager.playMenuMove();
      this.updateDisplay();
    };
    const moveUp = () => {
      this.p1Choice = this.nextReadyRowChoice(this.p1Choice, -1);
      AudioManager.playMenuMove();
      this.updateDisplay();
    };
    const moveDown = () => {
      this.p1Choice = this.nextReadyRowChoice(this.p1Choice, 1);
      AudioManager.playMenuMove();
      this.updateDisplay();
    };
    this.input.keyboard.on('keydown-A', moveLeft);
    this.input.keyboard.on('keydown-LEFT', moveLeft);
    this.input.keyboard.on('keydown-D', moveRight);
    this.input.keyboard.on('keydown-RIGHT', moveRight);
    this.input.keyboard.on('keydown-W', moveUp);
    this.input.keyboard.on('keydown-UP', moveUp);
    this.input.keyboard.on('keydown-S', moveDown);
    this.input.keyboard.on('keydown-DOWN', moveDown);

    this.input.keyboard.on('keydown-ENTER', () => this.goToStageSelect());
    this.input.keyboard.on('keydown-SPACE', () => this.goToStageSelect());
    this.input.keyboard.on('keydown-ESC', () => this.scene.start('MainMenu'));

    this.updateDisplay();
  }

  nextReadyChoice(current, dir) {
    let idx = current;
    for (let step = 0; step < CHARACTERS.length; step++) {
      idx = (idx + dir + CHARACTERS.length) % CHARACTERS.length;
      if (CHARACTERS[idx].spriteReady) return idx;
    }
    return current;
  }

  nextReadyRowChoice(current, rowDir) {
    const cols = this.gridCols || 5;
    const totalRows = Math.ceil(CHARACTERS.length / cols);
    const col = current % cols;
    let row = Math.floor(current / cols);
    for (let step = 0; step < totalRows; step++) {
      row = (row + rowDir + totalRows) % totalRows;
      const cand = row * cols + col;
      if (cand < CHARACTERS.length && CHARACTERS[cand].spriteReady) return cand;
    }
    return this.nextReadyChoice(current, rowDir > 0 ? cols : -cols);
  }

  update() {}

  pickRandomCpuIndex() {
    const readyOthers = [];
    for (let i = 0; i < CHARACTERS.length; i++) {
      if (CHARACTERS[i].spriteReady && i !== this.p1Choice) readyOthers.push(i);
    }
    if (readyOthers.length === 0) return this.p1Choice;
    return readyOthers[Math.floor(Math.random() * readyOthers.length)];
  }

  goToStageSelect() {
    if (this.confirmed) return;
    this.confirmed = true;
    AudioManager.playMenuConfirm();
    const cpuIdx = this.pickRandomCpuIndex();
    this.scene.start('StageSelect', {
      p1Char: CHARACTERS[this.p1Choice].id,
      p2Char: CHARACTERS[cpuIdx].id,
      cpuMode: true
    });
  }

  updateDisplay() {
    const cw = this.cardW || 126;
    const ch = this.cardH || 126;
    for (let i = 0; i < this.cards.length; i++) {
      const card = this.cards[i];
      const charObj = CHARACTERS[i];
      card.bg.clear();

      const selected = (i === this.p1Choice);
      const border = selected ? 0xFFD700 : (charObj.isPresenterLiact ? 0x00EECC : (charObj.isChefMaster ? 0xFFCC33 : card.theme.outer));
      const bg = selected ? 0x2a1d44 : (charObj.isPresenterLiact ? 0x102830 : (charObj.isChefMaster ? 0x261d14 : 0x1b1730));

      if (selected) {
        card.bg.lineStyle(6, 0x3399FF, 0.45);
        card.bg.strokeRoundedRect(-cw / 2 - 2, -ch / 2 - 2, cw + 4, ch + 4, 14);
      } else if (charObj.isPresenterLiact) {
        card.bg.lineStyle(3.5, 0xFF22AA, 0.35);
        card.bg.strokeRoundedRect(-cw / 2 - 1, -ch / 2 - 1, cw + 2, ch + 2, 13);
      }
      card.bg.fillStyle(bg, 0.94);
      card.bg.fillRoundedRect(-cw / 2, -ch / 2, cw, ch, 12);
      card.bg.lineStyle(selected ? 3.5 : 2, border, selected ? 1 : 0.78);
      card.bg.strokeRoundedRect(-cw / 2, -ch / 2, cw, ch, 12);
      card.container.setScale(selected ? 1.05 : 1);
      card.container.setDepth(selected ? 12 : 5);
    }

    const c1 = this.cards[this.p1Choice];
    this.p1Badge.setPosition(c1.cx, c1.cy - ch / 2 - 4);

    const ch1 = CHARACTERS[this.p1Choice];
    if (this.p1InfoPortrait) {
      this.p1InfoPortrait.setTexture('portrait_' + ch1.id);
    }
    this.p1Info.setText(
      `${ch1.name}\n` +
      `[${ch1.category}]\n` +
      `Arma: ${ch1.weaponName} · Esp: ${ch1.specialName}\n` +
      `VEL:${'★'.repeat(ch1.stats.speed)} POD:${'★'.repeat(ch1.stats.power)} DEF:${'★'.repeat(ch1.stats.defense)}`
    );
  }
}

// ────────────────────────────────────────────
//  SECCIÓN 12 — ESCENA 5: SELECCIÓN DE ESCENARIO
// ────────────────────────────────────────────
class StageSelectScene extends Phaser.Scene {
  constructor() { super({ key: 'StageSelect' }); }

  init(data) {
    this.p1Char = data.p1Char || 'don_hugo';
    this.p2Char = data.p2Char || 'kenny';
    this.cpuMode = true;
  }

  create() {
    AudioManager.playMusic('menu');
    this.add.image(W / 2, H / 2, 'stage_kitchen').setTint(0x3a2a3f);
    this.add.rectangle(W / 2, H / 2, W, H, 0x0b0816, 0.55);

    this.add.text(W / 2, 46, 'SELECCIÓN DE ESCENARIO', {
      fontSize: '36px', fontFamily: 'Impact, Arial Black',
      color: '#FFD700', stroke: '#000', strokeThickness: 5
    }).setOrigin(0.5);

    // Banner de enfrentamiento 1P vs CPU sorteado
    const c1 = CHARACTERS.find(c => c.id === this.p1Char);
    const c2 = CHARACTERS.find(c => c.id === this.p2Char);

    const vsBox = this.add.graphics();
    vsBox.fillStyle(0x1a142d, 0.94);
    vsBox.fillRoundedRect(W / 2 - 340, 82, 680, 74, 14);
    vsBox.lineStyle(2.5, 0xFFD700);
    vsBox.strokeRoundedRect(W / 2 - 340, 82, 680, 74, 14);

    this.add.graphics().fillStyle(0x112a55, 1).fillRoundedRect(W / 2 - 308, 91, 56, 56, 10)
      .lineStyle(2, 0x66BBFF).strokeRoundedRect(W / 2 - 308, 91, 56, 56, 10);
    this.add.image(W / 2 - 280, 119, 'portrait_' + c1.id).setDisplaySize(52, 52);
    this.add.text(W / 2 - 240, 119, `TÚ: ${c1.name}`, {
      fontSize: '18px', fontFamily: 'Arial', fontStyle: 'bold', color: '#66BBFF'
    }).setOrigin(0, 0.5);

    this.add.text(W / 2, 119, 'VS', {
      fontSize: '28px', fontFamily: 'Impact, Arial Black', color: '#FFD700',
      stroke: '#991100', strokeThickness: 4
    }).setOrigin(0.5);

    this.add.graphics().fillStyle(0x4d151d, 1).fillRoundedRect(W / 2 + 252, 91, 56, 56, 10)
      .lineStyle(2, 0xFF6666).strokeRoundedRect(W / 2 + 252, 91, 56, 56, 10);
    this.add.image(W / 2 + 280, 119, 'portrait_' + c2.id).setDisplaySize(52, 52);
    this.add.text(W / 2 + 240, 119, `CPU: ${c2.name}`, {
      fontSize: '18px', fontFamily: 'Arial', fontStyle: 'bold', color: '#FF7777'
    }).setOrigin(1, 0.5);

    const backBtn = this.add.text(90, 46, '← CAMBIAR CHEF', {
      fontSize: '15px', fontFamily: 'Arial', fontStyle: 'bold', color: '#AAA'
    }).setOrigin(0.5).setInteractive({ useHandCursor: true });
    backBtn.on('pointerdown', () => this.scene.start('CharSelect'));

    this.currentStageIdx = 0;

    this.stageCards = [];
    const cardW = 420, cardH = 260;

    STAGES.forEach((stage, idx) => {
      const cx = idx === 0 ? W / 2 - 250 : W / 2 + 250;
      const cy = H / 2 + 34;

      const container = this.add.container(cx, cy);

      const frame = this.add.graphics();
      frame.fillStyle(0x1a1a2e, 1);
      frame.fillRoundedRect(-cardW / 2, -cardH / 2, cardW, cardH, 16);
      frame.lineStyle(4, idx === 0 ? 0xFFD700 : 0x444466);
      frame.strokeRoundedRect(-cardW / 2, -cardH / 2, cardW, cardH, 16);
      container.add(frame);

      const thumb = this.add.image(0, -25, stage.id);
      thumb.setDisplaySize(cardW - 20, cardH - 80);
      container.add(thumb);

      const name = this.add.text(0, cardH / 2 - 45, stage.name, {
        fontSize: '20px', fontFamily: 'Arial', fontStyle: 'bold', color: '#FFF'
      }).setOrigin(0.5);
      container.add(name);

      const desc = this.add.text(0, cardH / 2 - 20, stage.desc, {
        fontSize: '12px', fontFamily: 'Arial', color: '#BBB'
      }).setOrigin(0.5);
      container.add(desc);

      container.setSize(cardW, cardH);
      container.setInteractive({ useHandCursor: true });
      container.on('pointerdown', () => {
        this.currentStageIdx = idx;
        this.startCombat();
      });

      this.stageCards.push({ container, frame, idx });
    });

    const startBtn = this.add.text(W / 2, H - 72, '🔥 ¡COMENZAR PELEA! [ENTER]', {
      fontSize: '26px', fontFamily: 'Impact, Arial Black',
      color: '#FFF', backgroundColor: '#CC2200', padding: { x: 28, y: 12 }
    }).setOrigin(0.5).setInteractive({ useHandCursor: true });

    startBtn.on('pointerdown', () => this.startCombat());

    this.input.keyboard.on('keydown-LEFT', () => {
      this.currentStageIdx = 0;
      this.updateHighlight();
    });
    this.input.keyboard.on('keydown-A', () => {
      this.currentStageIdx = 0;
      this.updateHighlight();
    });
    this.input.keyboard.on('keydown-RIGHT', () => {
      this.currentStageIdx = 1;
      this.updateHighlight();
    });
    this.input.keyboard.on('keydown-D', () => {
      this.currentStageIdx = 1;
      this.updateHighlight();
    });
    this.input.keyboard.on('keydown-ENTER', () => this.startCombat());
    this.input.keyboard.on('keydown-SPACE', () => this.startCombat());
    this.input.keyboard.on('keydown-ESC', () => this.scene.start('CharSelect'));
  }

  updateHighlight() {
    AudioManager.playMenuMove();
    this.stageCards.forEach((c, idx) => {
      c.frame.clear();
      c.frame.fillStyle(0x1a1a2e, 1);
      c.frame.fillRoundedRect(-210, -130, 420, 260, 16);
      c.frame.lineStyle(4, idx === this.currentStageIdx ? 0xFFD700 : 0x444466);
      c.frame.strokeRoundedRect(-210, -130, 420, 260, 16);
    });
  }

  startCombat() {
    AudioManager.playMenuConfirm();
    this.scene.start('Fight', {
      p1Char: this.p1Char,
      p2Char: this.p2Char,
      stage: STAGES[this.currentStageIdx].id,
      cpuMode: true
    });
  }
}

// ────────────────────────────────────────────
//  SECCIÓN 13 — ESCENA 6: COMBATE VS
// ────────────────────────────────────────────
class FightScene extends Phaser.Scene {
  constructor() { super({ key: 'Fight' }); }

  init(data) {
    this.p1CharId = data.p1Char || 'don_hugo';
    this.p2CharId = data.p2Char || 'kenny';
    this.stageKey = data.stage || 'stage_kitchen';
    this.cpuMode = true;
  }

  create() {
    // Escenario de fondo real
    this.add.image(W / 2, H / 2, this.stageKey);
    AudioManager.playMusic(this.stageKey === 'stage_fire' ? 'battle_fire' : 'battle');

    this.specialProjectiles = [];
    this.ambientTimer = null;
    this.fireOverlay = null;
    this.assistActive = false;
    this.assistOwner = null;
    this.assistUsedByP1 = false;
    this.assistUsedByCpu = false;
    this.assistUsedThisRound = false;
    this.assistRemaining = 0;
    this.cpuAssistThinkTimer = 0;
    this.assistObj = null;
    this.assistAttackSeq = 0;
    this.introActive = false;
    this.introSequenceId = 0;
    this.introTimers = [];
    this.introObjects = [];
    this.introStepHistory = [];
    this.hostObj = null;
    this.createAmbientEffects();

    // Luchadores
    this.fighter1 = new Fighter(this, 320, GROUND_Y, this.p1CharId, 1);
    this.fighter2 = new Fighter(this, W - 320, GROUND_Y, this.p2CharId, 2);

    const touchState = {
      left: false, right: false, crouch: false, block: false,
      jumpEdge: false, punchEdge: false, kickEdge: false, specialEdge: false,
      consume(k) { const v = !!this[k]; this[k] = false; return v; },
      resetAll() { this.left = this.right = this.crouch = this.block = false; }
    };
    this.touchState = touchState;
    this._resetTouchOnInterrupt = () => touchState.resetAll();
    window.addEventListener('blur', this._resetTouchOnInterrupt);
    document.addEventListener('visibilitychange', this._resetTouchOnInterrupt);

    // Mapeo unificado 1P (WASD + FGHR, Flechas + JKLU, y Controles Táctiles)
    this.p1Keys = {
      left:       this.input.keyboard.addKey('A'),
      right:      this.input.keyboard.addKey('D'),
      jump:       this.input.keyboard.addKey('W'),
      crouch:     this.input.keyboard.addKey('S'),
      punch:      this.input.keyboard.addKey('F'),
      kick:       this.input.keyboard.addKey('G'),
      block:      this.input.keyboard.addKey('H'),
      special:    this.input.keyboard.addKey('R'),
      altLeft:    this.input.keyboard.addKey('LEFT'),
      altRight:   this.input.keyboard.addKey('RIGHT'),
      altJump:    this.input.keyboard.addKey('UP'),
      altCrouch:  this.input.keyboard.addKey('DOWN'),
      altPunch:   this.input.keyboard.addKey('J'),
      altKick:    this.input.keyboard.addKey('K'),
      altBlock:   this.input.keyboard.addKey('L'),
      altSpecial: this.input.keyboard.addKey('U'),
      touch:      touchState
    };

    this.createHUD();

    this.currentRound = 1;
    this.p1Wins = 0;
    this.p2Wins = 0;
    this.roundTimer = ROUND_TIME;
    this.timerActive = false;
    this.roundOver = false;
    this.matchOver = false;
    this.matchStartTracked = false;
    this.hitRegistered = {};

    // Banner 1P vs CPU y acceso al menú (pill compacta debajo del timer sin tapar el letrero del set)
    const modePill = this.add.graphics().setDepth(15);
    modePill.fillStyle(0x0c0c18, 0.88);
    modePill.fillRoundedRect(W / 2 - 74, 68, 148, 22, 8);
    modePill.lineStyle(1.5, 0xFFD700, 0.85);
    modePill.strokeRoundedRect(W / 2 - 74, 68, 148, 22, 8);

    this.roundText = this.add.text(W / 2, 79, 'RONDA 1 · 1P vs CPU', {
      fontSize: '11px', fontFamily: 'Arial', fontStyle: 'bold',
      color: '#FFD700', stroke: '#000', strokeThickness: 2
    }).setOrigin(0.5).setDepth(16);

    const escMenu = this.add.text(W - 14, H - 14, '[ESC] Menú', {
      fontSize: '12px', fontFamily: 'Arial', fontStyle: 'bold',
      color: '#BBBBBB', stroke: '#000', strokeThickness: 2
    }).setOrigin(1, 1).setDepth(60).setInteractive({ useHandCursor: true });
    escMenu.on('pointerdown', () => {
      AudioManager.playMenuBack();
      this.scene.start('MainMenu');
    });
    this.input.keyboard.on('keydown-ESC', () => {
      AudioManager.playMenuBack();
      this.scene.start('MainMenu');
    });

    // Controles compactos de audio en esquina inferior izquierda
    const musHud = this.add.text(14, H - 14, '', {
      fontSize: '11px', fontFamily: 'Arial', fontStyle: 'bold',
      color: '#FFF', backgroundColor: '#171928', padding: { x: 7, y: 4 }
    }).setOrigin(0, 1).setDepth(60).setInteractive({ useHandCursor: true });
    const sfxHud = this.add.text(86, H - 14, '', {
      fontSize: '11px', fontFamily: 'Arial', fontStyle: 'bold',
      color: '#FFF', backgroundColor: '#171928', padding: { x: 7, y: 4 }
    }).setOrigin(0, 1).setDepth(60).setInteractive({ useHandCursor: true });
    const touchHud = this.add.text(158, H - 14, '', {
      fontSize: '11px', fontFamily: 'Arial', fontStyle: 'bold',
      color: '#FFF', backgroundColor: '#171928', padding: { x: 7, y: 4 }
    }).setOrigin(0, 1).setDepth(60).setInteractive({ useHandCursor: true });

    const isTouchCapable = ('ontouchstart' in window) ||
      (navigator.maxTouchPoints > 0) ||
      (window.matchMedia && window.matchMedia('(pointer: coarse)').matches);
    const isMobileUA = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent || '') ||
      (window.matchMedia && window.matchMedia('(pointer: coarse)').matches && !window.matchMedia('(any-pointer: fine)').matches);
    // Activo por defecto en móviles (táctil) y en PC como guía traslúcida reactiva al teclado (ocultable con 👆 GUÍA)
    this.touchControlsEnabled = !!isTouchCapable || !isMobileUA;
    this.createTouchControls(isMobileUA);

    const refreshHudAudio = () => {
      musHud.setText(AudioManager.musicEnabled ? '🎵 MÚS' : '🎵 OFF');
      musHud.setBackgroundColor(AudioManager.musicEnabled ? '#1b4a2e' : '#3a1a22');
      sfxHud.setText(AudioManager.sfxEnabled ? '🔊 SFX' : '🔇 OFF');
      sfxHud.setBackgroundColor(AudioManager.sfxEnabled ? '#1b4a2e' : '#3a1a22');
      const padLabel = isMobileUA
        ? (this.touchControlsEnabled ? '👆 TÁCTIL: ON' : '👆 TÁCTIL')
        : (this.touchControlsEnabled ? '⌨️ GUÍA: ON' : '⌨️ GUÍA: OFF');
      touchHud.setText(padLabel);
      touchHud.setBackgroundColor(this.touchControlsEnabled ? '#1b4a6e' : '#171928');
      if (this.touchPadContainer) this.touchPadContainer.setVisible(this.touchControlsEnabled);
    };
    refreshHudAudio();
    musHud.on('pointerdown', () => {
      AudioManager.unlock();
      AudioManager.setMusicEnabled(!AudioManager.musicEnabled);
      refreshHudAudio();
    });
    sfxHud.on('pointerdown', () => {
      AudioManager.unlock();
      AudioManager.setSfxEnabled(!AudioManager.sfxEnabled);
      if (AudioManager.sfxEnabled) AudioManager.playMenuConfirm();
      refreshHudAudio();
    });
    touchHud.on('pointerdown', () => {
      this.touchControlsEnabled = !this.touchControlsEnabled;
      refreshHudAudio();
    });

    // HUD de Combo
    this.comboText1 = this.add.text(220, H / 2 - 20, '', {
      fontSize: '48px', fontFamily: 'Impact, Arial Black',
      color: '#FFD700', stroke: '#000', strokeThickness: 6
    }).setOrigin(0.5).setDepth(60).setAlpha(0);

    this.comboText2 = this.add.text(W - 220, H / 2 - 20, '', {
      fontSize: '48px', fontFamily: 'Impact, Arial Black',
      color: '#FF6666', stroke: '#000', strokeThickness: 6
    }).setOrigin(0.5).setDepth(60).setAlpha(0);

    this.events.once('shutdown', this.cleanupScene, this);
    this.startRoundIntro();
  }

  createAmbientEffects() {
    const isFireStage = this.stageKey === 'stage_fire';

    if (isFireStage) {
      this.fireOverlay = this.add.rectangle(W / 2, H / 2, W, H, 0xFF4400, 0.06).setDepth(28);
      this.tweens.add({
        targets: this.fireOverlay,
        alpha: { from: 0.03, to: 0.11 },
        duration: 520,
        yoyo: true,
        repeat: -1,
        ease: 'Sine.easeInOut'
      });
    }

    const steamSpots = [235, 515, 785, 1055];
    let tick = 0;
    this.ambientTimer = this.time.addEvent({
      delay: isFireStage ? 130 : 240,
      loop: true,
      callback: () => {
        if (this.matchOver) return;
        tick++;

        // Vapor de cocina elevándose sobre los mesones
        if (tick % (isFireStage ? 3 : 2) === 0) {
          const sx = steamSpots[Math.floor(Math.random() * steamSpots.length)] + (Math.random() * 28 - 14);
          const sy = 425 + Math.random() * 14;
          const puff = this.add.circle(sx, sy, 8 + Math.random() * 10, 0xF4F8FF, 0.16).setDepth(4);
          this.tweens.add({
            targets: puff,
            y: sy - (55 + Math.random() * 45),
            x: sx + (Math.random() * 34 - 17),
            scaleX: 2.3,
            scaleY: 2.3,
            alpha: 0,
            duration: 1500 + Math.random() * 600,
            onComplete: () => puff.destroy()
          });
        }

        // Chispas y brasas flotantes (suaves en cocina normal, intensas en cocina en llamas)
        if (isFireStage || tick % 3 === 0) {
          const ex = 60 + Math.random() * (W - 120);
          const ey = isFireStage ? (540 + Math.random() * 170) : (430 + Math.random() * 40);
          const col = Math.random() < 0.5 ? 0xFFCC33 : 0xFF5500;
          const depth = isFireStage && Math.random() < 0.25 ? 24 : 5;
          const ember = this.add.circle(ex, ey, isFireStage ? (2 + Math.random() * 3.5) : 2, col, 0.85).setDepth(depth);
          this.tweens.add({
            targets: ember,
            y: ey - (110 + Math.random() * 190),
            x: ex + (Math.random() * 70 - 35),
            alpha: 0,
            scaleX: 0.3,
            scaleY: 0.3,
            duration: 1100 + Math.random() * 900,
            onComplete: () => ember.destroy()
          });
        }
      }
    });
  }

  createHUD() {
    const hudY = 28;
    const barW = 420;
    const barH = 30;

    // Retratos P1 y P2 en el HUD con medallón colorido
    this.add.graphics().fillStyle(0x112a55, 0.95).fillRoundedRect(16, hudY - 11, 52, 52, 10)
      .lineStyle(2, 0x66BBFF).strokeRoundedRect(16, hudY - 11, 52, 52, 10).setDepth(14);
    this.p1HudPortrait = this.add.image(42, hudY + 15, 'portrait_' + this.p1CharId).setDisplaySize(48, 48).setDepth(15);
    this.p1HudKOOverlay = this.createPortraitKOOverlay(42, hudY + 15, 48, 16);

    this.add.graphics().fillStyle(0x4d151d, 0.95).fillRoundedRect(W - 68, hudY - 11, 52, 52, 10)
      .lineStyle(2, 0xFF6666).strokeRoundedRect(W - 68, hudY - 11, 52, 52, 10).setDepth(14);
    this.p2HudPortrait = this.add.image(W - 42, hudY + 15, 'portrait_' + this.p2CharId).setDisplaySize(48, 48).setDepth(15);
    this.p2HudKOOverlay = this.createPortraitKOOverlay(W - 42, hudY + 15, 48, 16);

    // Fondos de barra
    this.add.graphics()
      .fillStyle(0x000000, 0.75)
      .fillRoundedRect(72, hudY - 2, barW + 4, barH + 4, 6)
      .setDepth(10);

    this.add.graphics()
      .fillStyle(0x000000, 0.75)
      .fillRoundedRect(W - 76 - barW, hudY - 2, barW + 4, barH + 4, 6)
      .setDepth(10);

    this.p1HealthBg = this.add.graphics().setDepth(11);
    this.p1HealthBg.fillStyle(0x331111);
    this.p1HealthBg.fillRect(74, hudY, barW, barH);

    this.p2HealthBg = this.add.graphics().setDepth(11);
    this.p2HealthBg.fillStyle(0x331111);
    this.p2HealthBg.fillRect(W - 74 - barW, hudY, barW, barH);

    // Barra "ghost" (retraso visual de daño)
    this.p1GhostBar = this.add.graphics().setDepth(11);
    this.p2GhostBar = this.add.graphics().setDepth(11);
    this.p1GhostHealth = 200;
    this.p2GhostHealth = 200;

    this.p1HealthBar = this.add.graphics().setDepth(12);
    this.p2HealthBar = this.add.graphics().setDepth(12);

    const c1 = CHARACTERS.find(c => c.id === this.p1CharId);
    const c2 = CHARACTERS.find(c => c.id === this.p2CharId);

    this.add.text(76, hudY - 4, `${c1.name.toUpperCase()} (P1)${c1.isPresenterLiact ? ' · LIACT MASTERCHEF' : ''}`, {
      fontSize: c1.isPresenterLiact ? '12.5px' : '14px', fontFamily: 'Arial', fontStyle: 'bold',
      color: c1.isPresenterLiact ? '#66FFEE' : '#66BBFF', stroke: '#000', strokeThickness: 3
    }).setOrigin(0, 1).setDepth(15);

    this.add.text(W - 76, hudY - 4, `${c2.name.toUpperCase()} (CPU)${c2.isPresenterLiact ? ' · LIACT MASTERCHEF' : ''}`, {
      fontSize: c2.isPresenterLiact ? '12.5px' : '14px', fontFamily: 'Arial', fontStyle: 'bold',
      color: c2.isPresenterLiact ? '#66FFEE' : '#FF6666', stroke: '#000', strokeThickness: 3
    }).setOrigin(1, 1).setDepth(15);

    // Temporizador
    this.add.graphics()
      .fillStyle(0x111122, 0.92)
      .fillRoundedRect(W / 2 - 40, 12, 80, 50, 10)
      .lineStyle(3, 0xFFD700)
      .strokeRoundedRect(W / 2 - 40, 12, 80, 50, 10)
      .setDepth(13);

    this.timerText = this.add.text(W / 2, 16, '99', {
      fontSize: '38px', fontFamily: 'Impact, Arial Black',
      color: '#FFFFFF', stroke: '#000', strokeThickness: 4
    }).setOrigin(0.5, 0).setDepth(15);

    // Indicadores de Rondas Ganadas
    this.p1WinDots = [];
    this.p2WinDots = [];
    for (let i = 0; i < ROUNDS_TO_WIN; i++) {
      const d1 = this.add.circle(76 + barW - 20 * i, hudY + barH + 12, 6, 0x333333).setDepth(15);
      this.p1WinDots.push(d1);
      const d2 = this.add.circle(W - 76 - barW + 20 * i, hudY + barH + 12, 6, 0x333333).setDepth(15);
      this.p2WinDots.push(d2);
    }

    // Barras Arcade de Poder Especial (P1 y CPU)
    this.p1SpecialDisplay = 1;
    this.p2SpecialDisplay = 1;
    this.p1SpecialWasReady = true;
    this.p2SpecialWasReady = true;
    this.specialSparkAcc = 0;

    this.p1SpecialBg = this.add.graphics().setDepth(13);
    this.p1SpecialFill = this.add.graphics().setDepth(14);
    this.p1SpecialText = this.add.text(78, hudY + barH + 14, '★ ESPECIAL LISTO [R / U]', {
      fontSize: '11px', fontFamily: 'Arial', fontStyle: 'bold', color: '#FFFFFF',
      stroke: '#000000', strokeThickness: 3
    }).setOrigin(0, 0.5).setDepth(16);

    this.p2SpecialBg = this.add.graphics().setDepth(13);
    this.p2SpecialFill = this.add.graphics().setDepth(14);
    this.p2SpecialText = this.add.text(W - 78, hudY + barH + 14, '★ ESPECIAL CPU LISTO', {
      fontSize: '11px', fontFamily: 'Arial', fontStyle: 'bold', color: '#FFFFFF',
      stroke: '#000000', strokeThickness: 3
    }).setOrigin(1, 0.5).setDepth(16);

    // Banner de Comentarios de los Chefs con retrato
    this.judgeContainer = this.add.container(W / 2, H - 42).setDepth(50);

    this.judgeBg = this.add.graphics();
    this.judgeBg.fillStyle(0x0a0a14, 0.85);
    this.judgeBg.fillRoundedRect(-400, -25, 800, 50, 12);
    this.judgeBg.lineStyle(2.5, 0xFFD700);
    this.judgeBg.strokeRoundedRect(-400, -25, 800, 50, 12);
    this.judgeContainer.add(this.judgeBg);

    this.judgePortrait = this.add.image(-365, 0, 'judge_yann').setDisplaySize(42, 42);
    this.judgeContainer.add(this.judgePortrait);

    this.judgeText = this.add.text(-330, 0, '', {
      fontSize: '14px', fontFamily: 'Arial', fontStyle: 'bold',
      color: '#FFD700', wordWrap: { width: 700 }
    }).setOrigin(0, 0.5);
    this.judgeContainer.add(this.judgeText);

    // Botón visible "¡PEDIR AYUDA!" para Jugador 1 (solo disponible cuando va perdiendo)
    this.assistBtnContainer = this.add.container(184, 126).setDepth(45);
    this.assistBtnBg = this.add.graphics();
    this.assistBtnContainer.add(this.assistBtnBg);

    this.assistBtnText = this.add.text(0, -4, '🆘 ¡PEDIR AYUDA!', {
      fontSize: '14px', fontFamily: 'Impact, Arial Black',
      color: '#FFFFFF', stroke: '#000000', strokeThickness: 3
    }).setOrigin(0.5);
    this.assistBtnContainer.add(this.assistBtnText);

    this.assistBtnSub = this.add.text(0, 11, 'Solo si vas perdiendo [E]', {
      fontSize: '9.5px', fontFamily: 'Arial', fontStyle: 'bold',
      color: '#FFE599'
    }).setOrigin(0.5);
    this.assistBtnContainer.add(this.assistBtnSub);

    this.assistBtnContainer.setSize(220, 38);
    this.assistBtnContainer.setInteractive({ useHandCursor: true });
    this.assistBtnContainer.on('pointerdown', () => this.requestJudgeAssist(1));
    this.input.keyboard.on('keydown-E', () => this.requestJudgeAssist(1));

    // Indicador simétrico de Asistencia Automática para la CPU (se activa al ir perdiendo)
    this.cpuAssistBtnContainer = this.add.container(W - 184, 126).setDepth(45);
    this.cpuAssistBtnBg = this.add.graphics();
    this.cpuAssistBtnContainer.add(this.cpuAssistBtnBg);

    this.cpuAssistBtnText = this.add.text(0, -4, '🤖 AYUDA CPU', {
      fontSize: '14px', fontFamily: 'Impact, Arial Black',
      color: '#FFFFFF', stroke: '#000000', strokeThickness: 3
    }).setOrigin(0.5);
    this.cpuAssistBtnContainer.add(this.cpuAssistBtnText);

    this.cpuAssistBtnSub = this.add.text(0, 11, 'Automática si CPU pierde', {
      fontSize: '9.5px', fontFamily: 'Arial', fontStyle: 'bold',
      color: '#FFD0C0'
    }).setOrigin(0.5);
    this.cpuAssistBtnContainer.add(this.cpuAssistBtnSub);

    // Indicador visual de los 5 segundos restantes de asistencia
    this.assistCountdownContainer = this.add.container(184, 160).setDepth(45).setVisible(false);
    const cdBg = this.add.graphics();
    cdBg.fillStyle(0x120c22, 0.92);
    cdBg.fillRoundedRect(-110, -12, 220, 24, 8);
    cdBg.lineStyle(2, 0xFFD700);
    cdBg.strokeRoundedRect(-110, -12, 220, 24, 8);
    this.assistCountdownContainer.add(cdBg);

    this.assistCountdownFill = this.add.graphics();
    this.assistCountdownContainer.add(this.assistCountdownFill);

    this.assistCountdownLabel = this.add.text(0, 0, '⏱ AYUDA: 5.0s', {
      fontSize: '11.5px', fontFamily: 'Arial', fontStyle: 'bold',
      color: '#FFFFFF', stroke: '#000000', strokeThickness: 3
    }).setOrigin(0.5);
    this.assistCountdownContainer.add(this.assistCountdownLabel);

    // Banner de presentación del chef ayudante
    this.assistBannerContainer = this.add.container(W / 2, 168).setDepth(55).setAlpha(0).setVisible(false);
    const abBg = this.add.graphics();
    abBg.fillStyle(0x1a0e2e, 0.94);
    abBg.fillRoundedRect(-270, -32, 540, 64, 14);
    abBg.lineStyle(3, 0xFFD700);
    abBg.strokeRoundedRect(-270, -32, 540, 64, 14);
    this.assistBannerContainer.add(abBg);

    this.assistBannerPortrait = this.add.image(-230, 0, 'judge_juanma').setDisplaySize(50, 50);
    this.assistBannerContainer.add(this.assistBannerPortrait);

    this.assistBannerTitle = this.add.text(-194, -12, '', {
      fontSize: '14px', fontFamily: 'Impact, Arial Black',
      color: '#FFD700', stroke: '#000000', strokeThickness: 3
    }).setOrigin(0, 0.5);
    this.assistBannerContainer.add(this.assistBannerTitle);

    this.assistBannerQuote = this.add.text(-194, 12, '', {
      fontSize: '12.5px', fontFamily: 'Arial', fontStyle: 'bold',
      color: '#FFFFFF', wordWrap: { width: 445 }
    }).setOrigin(0, 0.5);
    this.assistBannerContainer.add(this.assistBannerQuote);
  }

  showJudgeComment(category) {
    const q = getRandomChefComment(category);
    this.judgePortrait.setTexture('judge_' + q.chef);
    const cName = CHEFS_PANEL[q.chef].name;
    this.judgeText.setText(`${cName}: "${q.text}"`);

    this.judgeContainer.setAlpha(1);
    if (this.judgeFade) this.judgeFade.remove();
    this.judgeFade = this.time.delayedCall(3500, () => {
      this.tweens.add({ targets: this.judgeContainer, alpha: 0, duration: 500 });
    });
  }

  clearSpecialProjectiles() {
    if (!this.specialProjectiles) return;
    this.specialProjectiles.forEach(p => {
      if (p.gfx) p.gfx.destroy();
    });
    this.specialProjectiles = [];
  }

  spawnSpecialAttack(fighter, attackId) {
    const theme = SPECIAL_THEMES[fighter.charData.id] || SPECIAL_THEMES.default;
    const gfx = this.add.graphics().setDepth(26);
    const proj = {
      owner: fighter.playerNum,
      attacker: fighter,
      attackId: attackId,
      x: fighter.x + fighter.facing * 70,
      y: fighter.y - 125,
      vx: fighter.facing * 640,
      facing: fighter.facing,
      w: 100,
      h: 92,
      damage: Math.round(ATTACK_DATA.special.damage * fighter.powerMod),
      knockback: ATTACK_DATA.special.knockback,
      hitstun: ATTACK_DATA.special.hitstun,
      type: 'special',
      colors: theme,
      life: 1.05,
      age: 0,
      gfx: gfx
    };
    this.drawFireWave(proj);
    this.specialProjectiles.push(proj);
  }

  drawFireWave(proj) {
    const g = proj.gfx;
    const dir = proj.facing;
    const wave = Math.sin(proj.age * 45) * 7;
    const wave2 = Math.cos(proj.age * 36) * 6;
    const x = proj.x;
    const y = proj.y;

    g.clear();
    // Halo de calor envolvente
    g.fillStyle(proj.colors.outer, 0.25);
    g.fillCircle(x, y, 64 + wave * 0.4);

    // Estela trasera de fuego
    g.fillStyle(proj.colors.outer, 0.72);
    g.fillCircle(x - dir * 32, y - 10 + wave2 * 0.5, 24);
    g.fillCircle(x - dir * 36, y + 12 - wave2 * 0.5, 22);
    g.fillCircle(x - dir * 52, y + wave * 0.4, 15);

    // Lenguas orgánicas superiores, centrales e inferiores
    g.fillStyle(proj.colors.outer, 0.94);
    g.fillEllipse(x - dir * 6, y, 82, 66 + wave * 0.6);
    g.fillTriangle(x - dir * 24, y - 34, x - dir * 10, y - 8, x + dir * (44 + wave), y - 22 - wave2 * 0.6);
    g.fillTriangle(x - dir * 24, y + 34, x - dir * 10, y + 8, x + dir * (44 - wave), y + 22 + wave2 * 0.6);
    g.fillTriangle(x - dir * 18, y - 24, x - dir * 18, y + 24, x + dir * (66 + wave), y);

    // Capa intermedia brillante
    g.fillStyle(proj.colors.mid, 0.96);
    g.fillEllipse(x + dir * 2, y, 56, 44 + wave2 * 0.4);
    g.fillTriangle(x - dir * 14, y - 18, x - dir * 14, y + 18, x + dir * (50 + wave * 0.7), y);

    // Núcleo blanco-dorado incandescente
    g.fillStyle(proj.colors.core, 0.99);
    g.fillEllipse(x + dir * 12, y, 30, 22);
    g.fillCircle(x + dir * 24, y + wave2 * 0.3, 10);
  }

  createSpecialExplosion(x, y, blocked, colors) {
    const burst = this.add.graphics().setDepth(32);
    const colA = blocked ? 0x66CCFF : colors.outer;
    const colB = blocked ? 0xFFFFFF : colors.core;

    burst.fillStyle(colA, 0.75);
    burst.fillCircle(x, y, 48);
    burst.fillStyle(colB, 0.95);
    burst.fillCircle(x, y, 24);
    burst.lineStyle(4, colA, 0.9);
    burst.strokeCircle(x, y, 56);

    for (let i = 0; i < 10; i++) {
      const ang = (i / 10) * Math.PI * 2;
      const len = 32 + Math.random() * 28;
      burst.lineStyle(3, colB, 0.9);
      burst.beginPath();
      burst.moveTo(x + Math.cos(ang) * 14, y + Math.sin(ang) * 14);
      burst.lineTo(x + Math.cos(ang) * len, y + Math.sin(ang) * len);
      burst.strokePath();
    }

    this.tweens.add({
      targets: burst,
      alpha: 0,
      scaleX: 1.75,
      scaleY: 1.75,
      duration: 280,
      onComplete: () => burst.destroy()
    });
  }

  updateSpecialProjectiles(dt) {
    for (let i = this.specialProjectiles.length - 1; i >= 0; i--) {
      const p = this.specialProjectiles[i];
      p.age += dt;
      p.life -= dt;
      p.x += p.vx * dt;

      if (p.life <= 0 || p.x < 30 || p.x > W - 30) {
        p.gfx.destroy();
        this.specialProjectiles.splice(i, 1);
        continue;
      }

      this.drawFireWave(p);

      // Estela de chispas
      if (Math.random() < 0.75) {
        const spark = this.add.circle(
          p.x - p.facing * (20 + Math.random() * 25),
          p.y + (Math.random() * 44 - 22),
          3 + Math.random() * 3,
          Math.random() < 0.5 ? p.colors.mid : p.colors.core,
          0.9
        ).setDepth(25);
        this.tweens.add({
          targets: spark,
          x: spark.x - p.facing * 26,
          y: spark.y - (12 + Math.random() * 20),
          alpha: 0,
          duration: 220,
          onComplete: () => spark.destroy()
        });
      }

      // Colisión sincronizada con el oponente (owner 1/3 = lado P1, owner 2/4 = lado CPU)
      const isP1Side = p.owner === 1 || p.owner === 3;
      const isAssistProj = p.owner === 3 || p.owner === 4;
      const target = isP1Side ? this.fighter2 : this.fighter1;
      const attacker = isAssistProj ? p.attacker : (p.owner === 1 ? this.fighter1 : this.fighter2);
      const hitKey = isAssistProj ? `assist_${p.attackId}` : `p${p.owner}_${p.attackId}`;

      if (!this.roundOver && target.alive && !this.hitRegistered[hitKey]) {
        const projBox = {
          x: p.x - p.w / 2,
          y: p.y - p.h / 2,
          w: p.w,
          h: p.h,
          damage: p.damage,
          knockback: p.knockback,
          hitstun: p.hitstun,
          type: 'special',
          attackId: p.attackId
        };
        if (this.rectsOverlap(projBox, target.getHurtbox())) {
          const outcome = isAssistProj
            ? this.resolveAssistHit(attacker, projBox)
            : this.resolveAttackHit(attacker, target, projBox);
          this.createSpecialExplosion(p.x, p.y, outcome === 'blocked', p.colors);
          p.gfx.destroy();
          this.specialProjectiles.splice(i, 1);
        }
      }
    }
  }

  clearIntroSequence() {
    if (this.introTimers) {
      this.introTimers.forEach(t => { if (t && t.remove) t.remove(); });
      this.introTimers = [];
    }
    if (this.introObjects) {
      this.introObjects.forEach(o => { if (o && o.destroy) o.destroy(); });
      this.introObjects = [];
    }
    if (this.hostObj) {
      if (this.hostObj.mouthTimer && this.hostObj.mouthTimer.remove) this.hostObj.mouthTimer.remove();
      if (this.hostObj.walkTimer && this.hostObj.walkTimer.remove) this.hostObj.walkTimer.remove();
      if (this.hostObj.sprite) this.hostObj.sprite.destroy();
      if (this.hostObj.bubble) this.hostObj.bubble.destroy();
      this.hostObj = null;
    }
  }

  startRoundIntro() {
    this.introSequenceId = (this.introSequenceId || 0) + 1;
    const seqId = this.introSequenceId;
    this.clearIntroSequence();
    this.endJudgeAssist(true);
    this.assistActive = false;
    this.assistOwner = null;
    this.assistUsedByP1 = false;
    this.assistUsedByCpu = false;
    this.assistUsedThisRound = false;
    this.assistRemaining = 0;
    this.cpuAssistThinkTimer = 0;
    this.roundOver = false;
    this.introActive = true;
    this.timerActive = false;
    this.roundTimer = ROUND_TIME;
    this.timerText.setText(String(this.roundTimer).padStart(2, '0')).setColor('#FFFFFF');
    this.hitRegistered = {};
    this.clearSpecialProjectiles();
    if (this.timerEvent) {
      this.timerEvent.remove();
      this.timerEvent = null;
    }

    this.fighter1.reset(320);
    this.fighter2.reset(W - 320);
    this.p1GhostHealth = this.fighter1.maxHealth;
    this.p2GhostHealth = this.fighter2.maxHealth;
    this.p1SpecialDisplay = 1;
    this.p2SpecialDisplay = 1;
    this.p1SpecialWasReady = true;
    this.p2SpecialWasReady = true;
    if (this.p1HudPortrait) this.p1HudPortrait.clearTint();
    if (this.p2HudPortrait) this.p2HudPortrait.clearTint();
    if (this.p1HudKOOverlay) this.p1HudKOOverlay.setVisible(false);
    if (this.p2HudKOOverlay) this.p2HudKOOverlay.setVisible(false);
    this.cpuState = {
      decisionTimer: 0,
      decisionDelay: 0.16,
      moveDir: -1,
      attackCooldown: 0.5,
      blockTimer: 0,
      jumpCooldown: 0
    };

    this.introStepHistory = ['ROUND'];
    this.showJudgeComment('start');

    // Presentadora animada María Luisa Godoy (entrada, gestos sincronizados y salida)
    if (this.textures.exists('presenter_maria_luisa')) {
      this.spawnHostPresenter();
    }

    const introYOffset = this.hostObj ? -110 : 0;
    const roundAnnounce = this.add.text(W / 2, H / 2 + introYOffset, `RONDA ${this.currentRound}`, {
      fontSize: '64px', fontFamily: 'Impact, Arial Black',
      color: '#FFD700', stroke: '#000', strokeThickness: 8
    }).setOrigin(0.5).setDepth(100).setAlpha(0);
    this.introObjects.push(roundAnnounce);

    this.tweens.add({
      targets: roundAnnounce,
      alpha: 1, scaleX: 1.08, scaleY: 1.08, duration: 320, ease: 'Back.easeOut'
    });

    const scheduleStep = (delayMs, fn) => {
      const t = this.time.delayedCall(delayMs, () => {
        if (this.introSequenceId !== seqId || this.roundOver || this.matchOver) return;
        fn();
      });
      this.introTimers.push(t);
    };

    const runStepBanner = (label, opts) => {
      this.introStepHistory.push(opts.tag);
      if (this.hostObj) this.speakHostVisual(opts.hostText, opts.hostFrame || 4, opts.hostAltFrame);

      const bannerY = H / 2 + (opts.yOffset !== undefined ? opts.yOffset : introYOffset);
      const banner = this.add.text(W / 2, bannerY, label, {
        fontSize: opts.fontSize || '110px',
        fontFamily: 'Impact, Arial Black',
        color: opts.color || '#FFD700',
        stroke: opts.stroke || '#000000',
        strokeThickness: opts.strokeThickness || 10
      }).setOrigin(0.5).setDepth(102).setScale(2.1).setAlpha(0);
      this.introObjects.push(banner);

      const ring = this.add.graphics({ x: W / 2, y: bannerY }).setDepth(101);
      ring.lineStyle(opts.ringWidth || 5, opts.ringColor || 0xFFD700, 0.9);
      ring.strokeCircle(0, 0, opts.ringRadius || 62);
      this.introObjects.push(ring);

      if (opts.flashAlpha) {
        const scr = this.add.rectangle(W / 2, H / 2, W, H, opts.ringColor || 0xFFFFFF, opts.flashAlpha).setDepth(99);
        this.introObjects.push(scr);
        this.tweens.add({ targets: scr, alpha: 0, duration: 220, onComplete: () => scr.destroy() });
      }
      if (opts.stars) {
        for (let i = 0; i < opts.stars; i++) {
          const ang = (i / opts.stars) * Math.PI * 2;
          const st = this.add.star(W / 2, bannerY, 5, 5, 11, i % 2 === 0 ? 0xFFD700 : (opts.ringColor || 0x66EEFF), 0.95).setDepth(101);
          this.introObjects.push(st);
          this.tweens.add({
            targets: st,
            x: W / 2 + Math.cos(ang) * 210,
            y: bannerY + Math.sin(ang) * 115,
            alpha: 0,
            duration: 460,
            onComplete: () => st.destroy()
          });
        }
      }
      if (opts.shakeMs) this.cameras.main.shake(opts.shakeMs, opts.shakeAmp || 0.006);
      if (opts.sfx) opts.sfx();

      this.tweens.add({
        targets: banner,
        alpha: 1, scaleX: 1, scaleY: 1, duration: 190, ease: 'Back.easeOut'
      });
      this.tweens.add({
        targets: ring,
        alpha: 0, scaleX: 2.3, scaleY: 2.3, duration: 360,
        onComplete: () => ring.destroy()
      });

      scheduleStep(opts.holdMs || 540, () => {
        this.tweens.add({
          targets: banner,
          alpha: 0, scaleX: 1.35, scaleY: 1.35, duration: 160,
          onComplete: () => banner.destroy()
        });
      });
    };

    scheduleStep(550, () => {
      this.tweens.add({ targets: roundAnnounce, alpha: 0, y: '-=35', duration: 200, onComplete: () => roundAnnounce.destroy() });
      runStepBanner('3', {
        tag: '3', fontSize: '112px', color: '#FFFFFF', stroke: '#CC2200',
        ringColor: 0xFFD700, shakeMs: 75, shakeAmp: 0.004, holdMs: 470,
        hostText: '¡En sus estaciones... TRES!', hostFrame: 4,
        sfx: () => AudioManager.playCountdownTick(3)
      });
    });
    scheduleStep(1200, () => {
      runStepBanner('2', {
        tag: '2', fontSize: '116px', color: '#FFD700', stroke: '#991100',
        ringColor: 0xFF8800, shakeMs: 85, shakeAmp: 0.005, holdMs: 470,
        hostText: '¡Calentando los fogones... DOS!', hostFrame: 5,
        sfx: () => AudioManager.playCountdownTick(2)
      });
    });
    scheduleStep(1850, () => {
      runStepBanner('1', {
        tag: '1', fontSize: '122px', color: '#FF5522', stroke: '#000000',
        ringColor: 0xFF3300, shakeMs: 95, shakeAmp: 0.006, holdMs: 470,
        hostText: '¡Cuchillos en alto... UNO!', hostFrame: 6,
        sfx: () => AudioManager.playCountdownTick(1)
      });
    });
    scheduleStep(2500, () => {
      runStepBanner('¡A COCINAR!', {
        tag: 'A_COCINAR', fontSize: '78px', color: '#FFD700', stroke: '#AA1100',
        ringColor: 0xFF6600, ringRadius: 82, flashAlpha: 0.14, stars: 10,
        shakeMs: 130, shakeAmp: 0.009, holdMs: 560,
        hostText: '¡El reloj corre... ¡A COCINAR!', hostFrame: 8, hostAltFrame: 7,
        sfx: () => AudioManager.playCookStart()
      });
    });
    scheduleStep(3240, () => {
      runStepBanner('¡¿OÍDO?!', {
        tag: 'OIDO', fontSize: '92px', color: '#66FFEE', stroke: '#110033',
        ringColor: 0x00EECC, ringRadius: 92, flashAlpha: 0.24, stars: 14,
        shakeMs: 165, shakeAmp: 0.013, holdMs: 540,
        hostText: '¡¿OÍDO?! ¡Que comience el duelo!', hostFrame: 9,
        sfx: () => AudioManager.playOidoBang()
      });
    });
    scheduleStep(3960, () => {
      this.introStepHistory.push('FIGHT_START');
      if (this.hostObj) this.exitHostPresenter();
      this.introActive = false;
      this.timerActive = true;
      if (!this.matchStartTracked && this.currentRound === 1) {
        this.matchStartTracked = true;
        if (window.MasterChillAnalytics && typeof window.MasterChillAnalytics.trackMatchStart === 'function') {
          window.MasterChillAnalytics.trackMatchStart();
        }
      }
      if (this.timerEvent) this.timerEvent.remove();
      this.timerEvent = this.time.addEvent({
        delay: 1000, callback: this.tickTimer, callbackScope: this, loop: true
      });
    });
  }

  spawnHostPresenter() {
    const sx = W / 2;
    const sprite = this.add.sprite(sx - 85, GROUND_Y, 'presenter_maria_luisa', 0)
      .setOrigin(0.5, 0.953).setScale(1.0).setDepth(96).setAlpha(0);

    const bubble = this.add.container(sx, GROUND_Y - 38).setDepth(97).setAlpha(0);
    const bg = this.add.graphics();
    bg.fillStyle(0x130c26, 0.96).fillRoundedRect(-170, -40, 340, 76, 12);
    bg.lineStyle(3, 0x00EECC, 0.95).strokeRoundedRect(-170, -40, 340, 76, 12);
    bg.lineStyle(1.5, 0xFFD700, 0.8).strokeRoundedRect(-166, -36, 332, 68, 9);

    const nameLbl = this.add.text(0, -23, '🎙 CONDUCTORA · MARÍA LUISA GODOY', {
      fontSize: '11px', fontFamily: 'Arial', fontStyle: 'bold', color: '#66FFEE',
      stroke: '#000000', strokeThickness: 2
    }).setOrigin(0.5);
    const msgLbl = this.add.text(0, 8, `¡Bienvenidos a la Ronda ${this.currentRound}!`, {
      fontSize: '13.5px', fontFamily: 'Arial', fontStyle: 'bold', color: '#FFFFFF',
      align: 'center', wordWrap: { width: 314 }, stroke: '#000000', strokeThickness: 2
    }).setOrigin(0.5);
    bubble.add([bg, nameLbl, msgLbl]);

    this.tweens.add({ targets: sprite, alpha: 1, x: sx, duration: 360, ease: 'Cubic.easeOut' });
    this.tweens.add({ targets: bubble, alpha: 1, y: GROUND_Y - 42, duration: 300, ease: 'Back.easeOut' });

    let walkStep = 0;
    const walkTimer = this.time.addEvent({
      delay: 115,
      repeat: 3,
      callback: () => {
        if (!sprite.active) return;
        walkStep++;
        sprite.setFrame(walkStep < 3 ? (walkStep % 2) : 2);
      }
    });

    this.hostObj = { sprite, bubble, msgLbl, mouthTimer: null, walkTimer };
  }

  speakHostVisual(fullText, targetFrame, altFrame) {
    if (!this.hostObj || !this.hostObj.sprite || !this.hostObj.sprite.active) return;
    if (this.hostObj.mouthTimer) this.hostObj.mouthTimer.remove();
    if (this.hostObj.walkTimer) {
      this.hostObj.walkTimer.remove();
      this.hostObj.walkTimer = null;
    }

    const baseFrame = targetFrame !== undefined ? targetFrame : 4;
    const firstFrame = altFrame !== undefined ? altFrame : baseFrame;
    this.hostObj.sprite.setFrame(firstFrame);
    this.tweens.add({
      targets: this.hostObj.sprite,
      scaleX: 1.05, scaleY: 1.05, duration: 95, yoyo: true, ease: 'Quad.easeOut'
    });

    const words = fullText.split(' ');
    let shown = 0;
    let phase = 0;
    this.hostObj.msgLbl.setText('');
    this.hostObj.mouthTimer = this.time.addEvent({
      delay: 65,
      loop: true,
      callback: () => {
        if (!this.hostObj || !this.hostObj.sprite || !this.hostObj.sprite.active) return;
        shown = Math.min(words.length, shown + 1);
        this.hostObj.msgLbl.setText(words.slice(0, shown).join(' '));
        if (altFrame !== undefined && phase < 3) {
          this.hostObj.sprite.setFrame(phase % 2 === 0 ? altFrame : baseFrame);
        } else {
          this.hostObj.sprite.setFrame(baseFrame);
        }
        phase++;
        if (shown >= words.length) {
          this.hostObj.sprite.setFrame(baseFrame);
          this.hostObj.mouthTimer.remove();
          this.hostObj.mouthTimer = null;
        }
      }
    });
  }

  exitHostPresenter() {
    if (!this.hostObj) return;
    const h = this.hostObj;
    this.hostObj = null;
    if (h.mouthTimer) h.mouthTimer.remove();
    if (h.walkTimer) h.walkTimer.remove();
    if (h.sprite && h.sprite.active) h.sprite.setFrame(2);
    this.tweens.add({
      targets: [h.sprite, h.bubble],
      alpha: 0,
      y: '+=20',
      duration: 240,
      onComplete: () => {
        if (h.sprite) h.sprite.destroy();
        if (h.bubble) h.bubble.destroy();
      }
    });
  }

  tickTimer() {
    if (!this.timerActive || this.roundOver) return;
    this.roundTimer--;
    this.timerText.setText(String(this.roundTimer).padStart(2, '0'));

    if (this.roundTimer <= 10) {
      this.timerText.setColor('#FF3333');
    }

    if (this.roundTimer <= 0) {
      this.endRound('timeout');
    }
  }

  update(time, delta) {
    if (this.matchOver) return;
    const dt = delta / 1000;

    if (!this.roundOver) {
      if (this.introActive) {
        // Bloquear movimientos y ataques durante la presentación 3-2-1-¡A COCINAR!-¡¿OÍDO?!
        this.fighter1.vx = 0;
        this.fighter2.vx = 0;
        this.fighter1.update(dt, { isCPU: true }, this.fighter2);
        this.fighter2.update(dt, { isCPU: true }, this.fighter1);
      } else {
        this.updateCPU(dt);
        this.maybeTriggerCpuAssist(dt);
        this.fighter1.update(dt, this.p1Keys, this.fighter2);
        this.fighter2.update(dt, { isCPU: true }, this.fighter1);
        this.updateJudgeAssist(dt);
        this.checkCombat();
        this.updateSpecialProjectiles(dt);
        this.pushApart();
      }
    }

    this.updateHUD(dt);
    this.updateTouchControlVisuals();
  }

  canRequestAssist(ownerNum = 1) {
    if (this.introActive || this.roundOver || this.matchOver || !this.timerActive) return false;
    if (this.assistActive) return false;
    if (!this.fighter1 || !this.fighter2) return false;
    if (!this.fighter1.alive || !this.fighter2.alive) return false;
    if (ownerNum === 2) {
      if (this.assistUsedByCpu) return false;
      return this.fighter2.health < this.fighter1.health;
    }
    if (this.assistUsedByP1) return false;
    return this.fighter1.health < this.fighter2.health;
  }

  maybeTriggerCpuAssist(dt) {
    if (!this.canRequestAssist(2)) {
      this.cpuAssistThinkTimer = 0;
      return;
    }
    this.cpuAssistThinkTimer = (this.cpuAssistThinkTimer || 0) + dt;
    if (this.cpuAssistThinkTimer >= 0.45) {
      this.cpuAssistThinkTimer = 0;
      this.requestJudgeAssist(2);
    }
  }

  requestJudgeAssist(ownerNum = 1) {
    if (!this.canRequestAssist(ownerNum)) return false;

    const judgeId = CHEF_ASSIST_IDS[Math.floor(Math.random() * CHEF_ASSIST_IDS.length)];
    const meta = CHEF_ASSIST_DATA[judgeId];
    const theme = SPECIAL_THEMES[judgeId] || SPECIAL_THEMES.default;
    const quote = meta.quotes[Math.floor(Math.random() * meta.quotes.length)];
    const assisted = ownerNum === 2 ? this.fighter2 : this.fighter1;
    const target = ownerNum === 2 ? this.fighter1 : this.fighter2;

    this.assistActive = true;
    this.assistOwner = ownerNum;
    if (ownerNum === 2) {
      this.assistUsedByCpu = true;
    } else {
      this.assistUsedByP1 = true;
      this.assistUsedThisRound = true;
    }
    this.assistRemaining = 5.0;

    const spawnX = Phaser.Math.Clamp(
      assisted.x - assisted.facing * 110,
      STAGE_LEFT + 30,
      STAGE_RIGHT - 30
    );
    const facing = target.x >= spawnX ? 1 : -1;

    const shadow = this.add.ellipse(spawnX, GROUND_Y, 124, 20, 0x000000, 0.42).setDepth(11);
    const sprite = this.add.sprite(spawnX, GROUND_Y - 240, 'fighter_' + judgeId, 3)
      .setOrigin(0.5, 0.953)
      .setScale(1.12)
      .setDepth(14)
      .setFlipX(facing < 0);
    if (this.anims.exists(judgeId + '_jump')) {
      sprite.play(judgeId + '_jump');
    }

    const sideTag = ownerNum === 2 ? 'AYUDA CPU' : 'AYUDA P1';
    const tagBg = ownerNum === 2 ? '#FF4433' : '#FFD700';
    const tagFg = ownerNum === 2 ? '#FFFFFF' : '#111111';
    const tag = this.add.text(spawnX, GROUND_Y - 270, `★ ${meta.displayName} (${sideTag}) ★`, {
      fontSize: '12.5px', fontFamily: 'Arial', fontStyle: 'bold',
      color: tagFg, backgroundColor: tagBg, padding: { x: 7, y: 2 }
    }).setOrigin(0.5, 1).setDepth(16);

    // Efecto especial luminoso de entrada
    const entryRing = this.add.graphics().setDepth(28);
    entryRing.fillStyle(theme.outer, 0.45);
    entryRing.fillCircle(spawnX, GROUND_Y - 110, 68);
    entryRing.lineStyle(4, ownerNum === 2 ? 0xFF5533 : 0xFFD700, 0.95);
    entryRing.strokeCircle(spawnX, GROUND_Y - 110, 82);
    this.tweens.add({
      targets: entryRing,
      alpha: 0, scaleX: 1.75, scaleY: 1.75, duration: 360,
      onComplete: () => entryRing.destroy()
    });

    for (let i = 0; i < 10; i++) {
      const ang = (i / 10) * Math.PI * 2;
      const star = this.add.star(spawnX, GROUND_Y - 120, 5, 4, 9, i % 2 === 0 ? 0xFFD700 : theme.mid, 0.95).setDepth(29);
      this.tweens.add({
        targets: star,
        x: spawnX + Math.cos(ang) * 95,
        y: GROUND_Y - 120 + Math.sin(ang) * 75,
        alpha: 0, duration: 380,
        onComplete: () => star.destroy()
      });
    }

    AudioManager.playAssistEnter(judgeId);

    // Banner de presentación del chef ayudante
    if (this.assistBannerTween) this.assistBannerTween.stop();
    if (this.assistBannerHideTimer) this.assistBannerHideTimer.remove();
    this.assistBannerPortrait.setTexture(meta.portraitKey);
    this.assistBannerTitle.setText(
      ownerNum === 2
        ? `★ ¡${meta.displayName} AYUDA A LA CPU! (5s)`
        : `★ ¡${meta.displayName} AYUDA A P1! (5s)`
    );
    this.assistBannerQuote.setText(`"${quote}"`);
    this.assistBannerContainer.setVisible(true).setAlpha(0).setScale(0.88);
    this.assistBannerTween = this.tweens.add({
      targets: this.assistBannerContainer,
      alpha: 1, scaleX: 1, scaleY: 1, duration: 240, ease: 'Back.easeOut'
    });
    this.assistBannerHideTimer = this.time.delayedCall(2600, () => {
      if (this.assistBannerContainer && this.assistBannerContainer.visible) {
        this.tweens.add({
          targets: this.assistBannerContainer,
          alpha: 0, duration: 300,
          onComplete: () => {
            if (this.assistBannerContainer) this.assistBannerContainer.setVisible(false);
          }
        });
      }
    });

    const assistObj = {
      id: judgeId,
      ownerNum,
      x: spawnX,
      y: GROUND_Y,
      facing,
      sprite,
      shadow,
      tag,
      entering: true,
      exiting: false,
      state: 'jump',
      attackType: null,
      attackTimer: 0,
      attackId: 0,
      attackCooldown: 0.16,
      attackCycle: 0
    };
    this.assistObj = assistObj;

    // Animación de caída/aterrizaje de entrada
    this.tweens.add({
      targets: sprite,
      y: GROUND_Y,
      duration: 240,
      ease: 'Bounce.easeOut',
      onComplete: () => {
        if (!assistObj.exiting && assistObj.sprite && assistObj.sprite.active) {
          assistObj.entering = false;
          assistObj.state = 'idle';
          if (this.anims.exists(judgeId + '_idle')) {
            assistObj.sprite.play(judgeId + '_idle');
          }
        }
      }
    });

    return true;
  }

  updateJudgeAssist(dt) {
    if (!this.assistActive || !this.assistObj) return;
    const a = this.assistObj;

    this.assistRemaining = Math.max(0, this.assistRemaining - dt);
    if (this.assistRemaining <= 0) {
      this.endJudgeAssist(false);
      return;
    }

    // Actualizar indicador visual de 5s restantes bajo el lado correspondiente
    if (this.assistCountdownContainer) {
      this.assistCountdownContainer.setPosition(a.ownerNum === 2 ? W - 184 : 184, 160);
      this.assistCountdownContainer.setVisible(true);
      const pct = Phaser.Math.Clamp(this.assistRemaining / 5.0, 0, 1);
      this.assistCountdownFill.clear();
      this.assistCountdownFill.fillStyle(a.ownerNum === 2 ? 0xFF4433 : (pct > 0.35 ? 0xFF9900 : 0xFF3333), 0.92);
      this.assistCountdownFill.fillRoundedRect(-106, -8, Math.max(2, 212 * pct), 16, 5);
      this.assistCountdownLabel.setText(
        `⏱ AYUDA ${a.ownerNum === 2 ? 'CPU' : 'P1'}: ${this.assistRemaining.toFixed(1)}s`
      );
    }

    const target = a.ownerNum === 2 ? this.fighter1 : this.fighter2;
    if (a.entering || a.exiting || !target || !target.alive) return;

    a.facing = target.x >= a.x ? 1 : -1;
    a.sprite.setFlipX(a.facing < 0);

    if (a.attackType) {
      a.attackTimer -= dt * 60;
      const data = ATTACK_DATA[a.attackType];
      const total = data.startup + data.active + data.recovery;
      const elapsed = total - a.attackTimer;

      if (elapsed >= data.startup && elapsed < data.startup + data.active) {
        const hitKey = `assist_${a.attackId}`;
        if (!this.hitRegistered[hitKey]) {
          const hbX = a.x + a.facing * 45;
          const hbY = a.attackType === 'kick' ? a.y - 135 : a.attackType === 'special' ? a.y - 185 : a.y - 165;
          const hbW = data.range + (a.attackType === 'special' ? 55 : 32);
          const hbH = a.attackType === 'special' ? 95 : 65;
          const charMeta = CHARACTERS.find(c => c.id === a.id);
          const hb = {
            x: a.facing > 0 ? hbX : hbX - hbW,
            y: hbY,
            w: hbW,
            h: hbH,
            damage: a.attackType === 'special' ? 14 : a.attackType === 'kick' ? 10 : 7,
            knockback: data.knockback * 0.85,
            hitstun: data.hitstun,
            type: a.attackType,
            attackId: a.attackId,
            weapon: charMeta ? charMeta.weapon : 'chef_knife',
            theme: SPECIAL_THEMES[a.id] || SPECIAL_THEMES.default
          };
          if (this.rectsOverlap(hb, target.getHurtbox())) {
            this.resolveAssistHit(a, hb);
          }
        }
      }

      if (a.attackTimer <= 0) {
        a.attackType = null;
        a.state = 'idle';
        if (this.anims.exists(a.id + '_idle')) a.sprite.play(a.id + '_idle');
      }
    } else {
      a.attackCooldown -= dt;
      const dist = Math.abs(target.x - a.x);
      if (dist > 112) {
        a.x = Phaser.Math.Clamp(a.x + a.facing * 390 * dt, STAGE_LEFT, STAGE_RIGHT);
        if (a.state !== 'walk') {
          a.state = 'walk';
          if (this.anims.exists(a.id + '_walk')) a.sprite.play(a.id + '_walk');
        }
      } else if (a.attackCooldown <= 0) {
        const seq = ['punch', 'kick', 'punch', 'special'];
        const atk = seq[a.attackCycle % seq.length];
        a.attackCycle++;
        const data = ATTACK_DATA[atk];
        a.attackType = atk;
        a.state = atk;
        a.attackId = ++this.assistAttackSeq;
        a.attackTimer = data.startup + data.active + data.recovery;
        a.attackCooldown = 0.42;
        if (this.anims.exists(a.id + '_' + atk)) a.sprite.play(a.id + '_' + atk);
        SoundFX.playAssistAttack(atk);

        if (atk === 'special') {
          this.spawnAssistSpecialWave(a);
        }
      } else if (a.state !== 'idle') {
        a.state = 'idle';
        if (this.anims.exists(a.id + '_idle')) a.sprite.play(a.id + '_idle');
      }
    }

    a.sprite.setPosition(a.x, a.y);
    a.shadow.setPosition(a.x, GROUND_Y);
    a.tag.setPosition(a.x, a.y - 255);
  }

  spawnAssistSpecialWave(assist) {
    const theme = SPECIAL_THEMES[assist.id] || SPECIAL_THEMES.default;
    const gfx = this.add.graphics().setDepth(26);
    const waveId = ++this.assistAttackSeq;
    const proj = {
      owner: assist.ownerNum === 2 ? 4 : 3,
      attacker: assist,
      attackId: waveId,
      x: assist.x + assist.facing * 70,
      y: assist.y - 125,
      vx: assist.facing * 640,
      facing: assist.facing,
      w: 100,
      h: 92,
      damage: 14,
      knockback: ATTACK_DATA.special.knockback * 0.9,
      hitstun: ATTACK_DATA.special.hitstun,
      type: 'special',
      colors: theme,
      life: 0.95,
      age: 0,
      gfx
    };
    this.drawFireWave(proj);
    this.specialProjectiles.push(proj);
  }

  resolveAssistHit(assist, hitbox) {
    const hitKey = `assist_${hitbox.attackId}`;
    if (this.hitRegistered[hitKey]) return false;
    this.hitRegistered[hitKey] = true;

    const isCpuSide = assist && assist.ownerNum === 2;
    const target = isCpuSide ? this.fighter1 : this.fighter2;
    const winnerNum = isCpuSide ? 2 : 1;
    if (!target || !target.alive) return false;
    const res = target.takeDamage(hitbox);
    if (res === 'hit') {
      this.showJudgeComment(hitbox.type === 'special' ? 'special' : 'hit');
    } else if (res === 'blocked') {
      this.showJudgeComment('block');
    }
    if (!target.alive) {
      this.endRound('ko', winnerNum);
    }
    return res;
  }

  endJudgeAssist(immediate) {
    if (!this.assistActive && !this.assistObj) return;
    this.assistActive = false;
    this.assistOwner = null;
    this.assistRemaining = 0;

    if (this.assistCountdownContainer) this.assistCountdownContainer.setVisible(false);
    if (this.assistBannerHideTimer) {
      this.assistBannerHideTimer.remove();
      this.assistBannerHideTimer = null;
    }
    if (this.assistBannerContainer) {
      this.assistBannerContainer.setVisible(false).setAlpha(0);
    }

    const a = this.assistObj;
    this.assistObj = null;
    if (!a) return;
    a.exiting = true;

    if (immediate) {
      AudioManager.stopChefAssistClip();
      if (a.sprite) a.sprite.destroy();
      if (a.shadow) a.shadow.destroy();
      if (a.tag) a.tag.destroy();
      return;
    }

    const meta = CHEF_ASSIST_DATA[a.id];
    const theme = SPECIAL_THEMES[a.id] || SPECIAL_THEMES.default;
    AudioManager.playAssistExit(a.id);

    if (a.sprite && a.sprite.active && this.anims.exists(a.id + '_victory')) {
      a.sprite.play(a.id + '_victory');
    }

    const byeTxt = this.add.text(a.x, a.y - 268, `"${meta.farewell}"`, {
      fontSize: '13px', fontFamily: 'Arial', fontStyle: 'bold',
      color: '#FFF8CC', backgroundColor: '#1a1026', padding: { x: 8, y: 4 },
      stroke: '#000', strokeThickness: 3
    }).setOrigin(0.5, 1).setDepth(38);

    const exitRing = this.add.graphics().setDepth(30);
    exitRing.fillStyle(theme.mid, 0.45);
    exitRing.fillCircle(a.x, a.y - 120, 56);
    this.tweens.add({
      targets: exitRing,
      alpha: 0, scaleX: 1.9, scaleY: 1.9, duration: 360,
      onComplete: () => exitRing.destroy()
    });

    this.tweens.add({
      targets: [a.sprite, a.tag, a.shadow],
      alpha: 0,
      duration: 360,
      onComplete: () => {
        if (a.sprite) a.sprite.destroy();
        if (a.shadow) a.shadow.destroy();
        if (a.tag) a.tag.destroy();
      }
    });
    if (a.sprite) {
      this.tweens.add({
        targets: a.sprite,
        y: a.y - 180,
        duration: 360,
        ease: 'Cubic.easeIn'
      });
    }
    this.tweens.add({
      targets: byeTxt,
      y: byeTxt.y - 45,
      alpha: 0,
      duration: 950,
      onComplete: () => byeTxt.destroy()
    });
  }

  pushApart() {
    const dist = Math.abs(this.fighter1.x - this.fighter2.x);
    if (dist < 95) {
      const push = (95 - dist) / 2 + 1;
      if (this.fighter1.x < this.fighter2.x) {
        this.fighter1.x -= push;
        this.fighter2.x += push;
      } else {
        this.fighter1.x += push;
        this.fighter2.x -= push;
      }
    }
  }

  resolveAttackHit(attacker, defender, hitbox) {
    const hitKey = `p${attacker.playerNum}_${hitbox.attackId}`;
    if (this.hitRegistered[hitKey]) return false;
    this.hitRegistered[hitKey] = true;

    const res = defender.takeDamage(hitbox);
    if (res === 'hit') {
      this.showJudgeComment(hitbox.type === 'special' ? 'special' : 'hit');
      attacker.comboCount++;
      attacker.comboTimer = 45;
      this.showComboHit(attacker.playerNum, attacker.comboCount);
    } else if (res === 'blocked') {
      this.showJudgeComment('block');
    }

    if (!defender.alive) {
      this.endRound('ko', attacker.playerNum);
    }
    return res;
  }

  checkCombat() {
    const pairs = [
      [this.fighter1, this.fighter2],
      [this.fighter2, this.fighter1]
    ];
    for (const [attacker, defender] of pairs) {
      const hb = attacker.getHitbox();
      if (!hb) continue;
      const hitKey = `p${attacker.playerNum}_${hb.attackId}`;
      if (this.hitRegistered[hitKey]) continue;
      if (this.rectsOverlap(hb, defender.getHurtbox())) {
        this.resolveAttackHit(attacker, defender, hb);
      }
    }
  }

  rectsOverlap(a, b) {
    return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
  }

  endRound(reason, winner) {
    if (this.roundOver) return;
    this.roundOver = true;
    this.timerActive = false;
    if (this.timerEvent) this.timerEvent.remove();
    this.endJudgeAssist(true);
    this.clearSpecialProjectiles();
    AudioManager.playRoundEnd(reason);

    if (reason === 'timeout') {
      this.showJudgeComment('timeout');
      if (this.fighter1.health > this.fighter2.health) winner = 1;
      else if (this.fighter2.health > this.fighter1.health) winner = 2;
      else winner = 0;
    } else {
      this.showJudgeComment('ko');
    }

    if (winner === 1) {
      this.p1Wins++;
      this.fighter1.setVictory();
      if (reason === 'ko' && this.p2HudPortrait) {
        this.p2HudPortrait.setTint(0x778899);
        if (this.p2HudKOOverlay) this.p2HudKOOverlay.setVisible(true);
      }
    } else if (winner === 2) {
      this.p2Wins++;
      this.fighter2.setVictory();
      if (reason === 'ko' && this.p1HudPortrait) {
        this.p1HudPortrait.setTint(0x778899);
        if (this.p1HudKOOverlay) this.p1HudKOOverlay.setVisible(true);
      }
    }

    for (let i = 0; i < this.p1Wins && i < this.p1WinDots.length; i++) {
      this.p1WinDots[i].setFillStyle(0x3388FF);
    }
    for (let i = 0; i < this.p2Wins && i < this.p2WinDots.length; i++) {
      this.p2WinDots[i].setFillStyle(0xFF3333);
    }

    const resultTxt = this.add.text(W / 2, H / 2, reason === 'ko' ? '¡K.O.!' : '¡TIEMPO!', {
      fontSize: '76px', fontFamily: 'Impact, Arial Black',
      color: '#FF3300', stroke: '#000', strokeThickness: 8
    }).setOrigin(0.5).setDepth(100).setAlpha(0);

    this.tweens.add({
      targets: resultTxt, alpha: 1, scaleX: 1.2, scaleY: 1.2, duration: 400, ease: 'Back.easeOut'
    });

    this.time.delayedCall(2200, () => {
      resultTxt.destroy();

      if (this.p1Wins >= ROUNDS_TO_WIN || this.p2Wins >= ROUNDS_TO_WIN) {
        this.matchOver = true;
        const matchWinner = this.p1Wins >= ROUNDS_TO_WIN ? 1 : 2;
        const winId = matchWinner === 1 ? this.p1CharId : this.p2CharId;
        const loseId = matchWinner === 1 ? this.p2CharId : this.p1CharId;

        this.scene.start('Result', {
          winner: matchWinner,
          winChar: winId,
          loseChar: loseId,
          p1Char: this.p1CharId,
          p2Char: this.p2CharId,
          stage: this.stageKey,
          p1Wins: this.p1Wins,
          p2Wins: this.p2Wins,
          cpuMode: true
        });
      } else {
        this.currentRound++;
        this.roundText.setText(`RONDA ${this.currentRound} · 1P vs CPU`);
        this.timerText.setColor('#FFFFFF');
        this.startRoundIntro();
      }
    });
  }

  updateHUD(dt) {
    const barW = 420, barH = 30;
    const hudY = 28;

    // Fade ghost bars toward real value
    this.p1GhostHealth = Math.max(this.fighter1.health, this.p1GhostHealth - 0.55);
    this.p2GhostHealth = Math.max(this.fighter2.health, this.p2GhostHealth - 0.55);

    // Ghost bar P1 (amarillo/naranja, se desvanece)
    this.p1GhostBar.clear();
    const p1GhostPct = this.p1GhostHealth / this.fighter1.maxHealth;
    this.p1GhostBar.fillStyle(0xFFAA00);
    this.p1GhostBar.fillRect(74, hudY, barW * p1GhostPct, barH);

    // Real health bar P1
    this.p1HealthBar.clear();
    const p1Pct = this.fighter1.health / this.fighter1.maxHealth;
    const p1Col = p1Pct > 0.5 ? 0x22CC44 : p1Pct > 0.25 ? 0xCCAA22 : 0xCC2222;
    this.p1HealthBar.fillStyle(p1Col);
    this.p1HealthBar.fillRect(74, hudY, barW * p1Pct, barH);

    // Ghost bar P2
    this.p2GhostBar.clear();
    const p2GhostPct = this.p2GhostHealth / this.fighter2.maxHealth;
    const p2BarX = W - 74 - barW;
    this.p2GhostBar.fillStyle(0xFFAA00);
    this.p2GhostBar.fillRect(p2BarX + barW * (1 - p2GhostPct), hudY, barW * p2GhostPct, barH);

    // Real health bar P2
    this.p2HealthBar.clear();
    const p2Pct = this.fighter2.health / this.fighter2.maxHealth;
    const p2Col = p2Pct > 0.5 ? 0x22CC44 : p2Pct > 0.25 ? 0xCCAA22 : 0xCC2222;
    this.p2HealthBar.fillStyle(p2Col);
    this.p2HealthBar.fillRect(p2BarX + barW * (1 - p2Pct), hudY, barW * p2Pct, barH);

    this.drawSpecialMeter(1, this.fighter1, dt || 0.016);
    this.drawSpecialMeter(2, this.fighter2, dt || 0.016);

    this.updateAssistButtonUI();
  }

  drawSpecialMeter(playerNum, fighter, dt) {
    const isP1 = playerNum === 1;
    const bgGfx = isP1 ? this.p1SpecialBg : this.p2SpecialBg;
    const fillGfx = isP1 ? this.p1SpecialFill : this.p2SpecialFill;
    const labelTxt = isP1 ? this.p1SpecialText : this.p2SpecialText;
    if (!bgGfx || !fillGfx || !labelTxt) return;

    const maxCd = ATTACK_DATA.special.cooldown;
    const targetPct = fighter.specialCooldown > 0
      ? Phaser.Math.Clamp(1 - (fighter.specialCooldown / maxCd), 0, 1)
      : 1;
    const prevDisplay = isP1 ? this.p1SpecialDisplay : this.p2SpecialDisplay;
    const displayPct = targetPct < prevDisplay - 0.35
      ? targetPct
      : prevDisplay + (targetPct - prevDisplay) * Math.min(1, dt * 14);

    if (isP1) this.p1SpecialDisplay = displayPct;
    else this.p2SpecialDisplay = displayPct;

    const ready = targetPct >= 0.999;
    const wasReady = isP1 ? this.p1SpecialWasReady : this.p2SpecialWasReady;
    const theme = SPECIAL_THEMES[fighter.charData.id] || SPECIAL_THEMES.default;

    const meterW = 248;
    const meterH = 16;
    const meterX = isP1 ? 74 : (W - 74 - meterW);
    const meterY = 64;

    if (ready && !wasReady) {
      if (isP1) AudioManager.playSpecialReady();
      const burst = this.add.graphics().setDepth(17);
      burst.lineStyle(3, 0xFFFFFF, 0.95);
      burst.strokeRoundedRect(meterX - 2, meterY - 2, meterW + 4, meterH + 4, 6);
      this.tweens.add({
        targets: burst, alpha: 0, duration: 280,
        onComplete: () => burst.destroy()
      });
    }
    if (isP1) this.p1SpecialWasReady = ready;
    else this.p2SpecialWasReady = ready;

    const pulse = ready ? (0.72 + Math.sin(this.time.now * 0.012) * 0.28) : 0.75;
    bgGfx.clear();
    bgGfx.fillStyle(0x0c0e1c, 0.94);
    bgGfx.fillRoundedRect(meterX, meterY, meterW, meterH, 5);
    bgGfx.lineStyle(ready ? 2.2 : 1.5, ready ? 0xFFD700 : 0x3f4a6b, pulse);
    bgGfx.strokeRoundedRect(meterX, meterY, meterW, meterH, 5);

    fillGfx.clear();
    const fillW = Math.max(0, (meterW - 4) * displayPct);
    if (fillW > 1) {
      const fx = isP1 ? (meterX + 2) : (meterX + meterW - 2 - fillW);
      fillGfx.fillStyle(ready ? theme.mid : theme.outer, 0.95);
      fillGfx.fillRoundedRect(fx, meterY + 2, fillW, meterH - 4, 3);
      fillGfx.fillStyle(ready ? theme.core : theme.mid, 0.85);
      fillGfx.fillRoundedRect(fx, meterY + 3, fillW, Math.max(2, (meterH - 6) * 0.45), 2);
    }

    // Divisiones segmentadas arcade (25%, 50%, 75%)
    bgGfx.lineStyle(1, 0x05060c, 0.55);
    for (let s = 1; s <= 3; s++) {
      const sx = meterX + (meterW * s) / 4;
      bgGfx.beginPath();
      bgGfx.moveTo(sx, meterY + 2);
      bgGfx.lineTo(sx, meterY + meterH - 2);
      bgGfx.strokePath();
    }

    if (ready) {
      labelTxt.setText(isP1 ? '★ ESPECIAL LISTO [R / U] ★' : '★ ESPECIAL CPU LISTO ★');
      labelTxt.setColor('#FFD700');
      if (Math.random() < 0.14) {
        const sx = meterX + 8 + Math.random() * (meterW - 16);
        const sp = this.add.circle(sx, meterY + 4, 2 + Math.random() * 1.5, theme.core, 0.9).setDepth(17);
        this.tweens.add({
          targets: sp,
          y: meterY - 12 - Math.random() * 8,
          alpha: 0,
          duration: 320,
          onComplete: () => sp.destroy()
        });
      }
    } else {
      const pctNum = Math.floor(targetPct * 100);
      labelTxt.setText(isP1 ? `ENERGÍA ESPECIAL ${pctNum}%` : `${pctNum}% ENERGÍA CPU`);
      labelTxt.setColor('#B8C6E8');
    }
  }

  updateAssistButtonUI() {
    if (!this.assistBtnBg || !this.assistBtnContainer) return;
    const readyP1 = this.canRequestAssist(1);
    this.assistBtnBg.clear();

    if (this.assistActive && this.assistOwner === 1) {
      this.assistBtnBg.fillStyle(0x3a2508, 0.92);
      this.assistBtnBg.fillRoundedRect(-110, -19, 220, 38, 10);
      this.assistBtnBg.lineStyle(2.5, 0xFFD700, 1);
      this.assistBtnBg.strokeRoundedRect(-110, -19, 220, 38, 10);
      this.assistBtnText.setText('🔥 AYUDA EN CURSO');
      this.assistBtnSub.setText(`Chef en combate (${Math.ceil(this.assistRemaining)}s)`);
      this.assistBtnContainer.setAlpha(0.88).setScale(1);
    } else if (this.assistActive && this.assistOwner === 2) {
      this.assistBtnBg.fillStyle(0x23162a, 0.84);
      this.assistBtnBg.fillRoundedRect(-110, -19, 220, 38, 10);
      this.assistBtnBg.lineStyle(2, 0x886699, 0.8);
      this.assistBtnBg.strokeRoundedRect(-110, -19, 220, 38, 10);
      this.assistBtnText.setText('¡PEDIR AYUDA!');
      this.assistBtnSub.setText('Esperando fin de ayuda CPU');
      this.assistBtnContainer.setAlpha(0.55).setScale(1);
    } else if (this.assistUsedByP1) {
      this.assistBtnBg.fillStyle(0x1f2230, 0.82);
      this.assistBtnBg.fillRoundedRect(-110, -19, 220, 38, 10);
      this.assistBtnBg.lineStyle(2, 0x555c77, 0.8);
      this.assistBtnBg.strokeRoundedRect(-110, -19, 220, 38, 10);
      this.assistBtnText.setText('✔ AYUDA USADA');
      this.assistBtnSub.setText('Disponible en la próxima ronda');
      this.assistBtnContainer.setAlpha(0.50).setScale(1);
    } else if (readyP1) {
      const pulse = 1 + Math.sin(this.time.now * 0.009) * 0.035;
      this.assistBtnBg.fillStyle(0xCC2200, 0.96);
      this.assistBtnBg.fillRoundedRect(-110, -19, 220, 38, 10);
      this.assistBtnBg.lineStyle(2.5, 0xFFD700, 1);
      this.assistBtnBg.strokeRoundedRect(-110, -19, 220, 38, 10);
      this.assistBtnText.setText('🆘 ¡PEDIR AYUDA!');
      this.assistBtnSub.setText('Click o [E] · Refuerzo 5s');
      this.assistBtnContainer.setAlpha(1).setScale(pulse);
    } else {
      this.assistBtnBg.fillStyle(0x1a1e2e, 0.82);
      this.assistBtnBg.fillRoundedRect(-110, -19, 220, 38, 10);
      this.assistBtnBg.lineStyle(2, 0x4b5575, 0.8);
      this.assistBtnBg.strokeRoundedRect(-110, -19, 220, 38, 10);
      this.assistBtnText.setText('¡PEDIR AYUDA!');
      this.assistBtnSub.setText('Disponible solo si vas perdiendo');
      this.assistBtnContainer.setAlpha(0.48).setScale(1);
    }

    // Actualizar insignia simétrica de Ayuda Automática para la CPU
    if (!this.cpuAssistBtnBg || !this.cpuAssistBtnContainer) return;
    this.cpuAssistBtnBg.clear();
    if (this.assistActive && this.assistOwner === 2) {
      this.cpuAssistBtnBg.fillStyle(0x3a1012, 0.94);
      this.cpuAssistBtnBg.fillRoundedRect(-110, -19, 220, 38, 10);
      this.cpuAssistBtnBg.lineStyle(2.5, 0xFF4433, 1);
      this.cpuAssistBtnBg.strokeRoundedRect(-110, -19, 220, 38, 10);
      this.cpuAssistBtnText.setText('🔥 AYUDA CPU ACTIVA');
      this.cpuAssistBtnSub.setText(`Chef reforzando (${Math.ceil(this.assistRemaining)}s)`);
      this.cpuAssistBtnContainer.setAlpha(0.95);
    } else if (this.assistUsedByCpu) {
      this.cpuAssistBtnBg.fillStyle(0x1f2230, 0.82);
      this.cpuAssistBtnBg.fillRoundedRect(-110, -19, 220, 38, 10);
      this.cpuAssistBtnBg.lineStyle(2, 0x555c77, 0.8);
      this.cpuAssistBtnBg.strokeRoundedRect(-110, -19, 220, 38, 10);
      this.cpuAssistBtnText.setText('✔ AYUDA CPU USADA');
      this.cpuAssistBtnSub.setText('Próxima ronda disponible');
      this.cpuAssistBtnContainer.setAlpha(0.50);
    } else if (this.canRequestAssist(2)) {
      this.cpuAssistBtnBg.fillStyle(0x992200, 0.95);
      this.cpuAssistBtnBg.fillRoundedRect(-110, -19, 220, 38, 10);
      this.cpuAssistBtnBg.lineStyle(2.5, 0xFF9933, 1);
      this.cpuAssistBtnBg.strokeRoundedRect(-110, -19, 220, 38, 10);
      this.cpuAssistBtnText.setText('⚠️ CPU PIDIENDO AYUDA');
      this.cpuAssistBtnSub.setText('Refuerzo automático 5s');
      this.cpuAssistBtnContainer.setAlpha(0.96);
    } else {
      this.cpuAssistBtnBg.fillStyle(0x1a1e2e, 0.82);
      this.cpuAssistBtnBg.fillRoundedRect(-110, -19, 220, 38, 10);
      this.cpuAssistBtnBg.lineStyle(2, 0x4b5575, 0.8);
      this.cpuAssistBtnBg.strokeRoundedRect(-110, -19, 220, 38, 10);
      this.cpuAssistBtnText.setText('🤖 AYUDA CPU');
      this.cpuAssistBtnSub.setText(this.assistActive ? 'Esperando turno actual' : 'Automática si CPU pierde');
      this.cpuAssistBtnContainer.setAlpha(0.48);
    }
  }

  showComboHit(playerNum, count) {
    if (count < 2) return;
    AudioManager.playCombo(count);
    const fighter = playerNum === 1 ? this.fighter1 : this.fighter2;
    if (fighter && fighter.alive) {
      const theme = SPECIAL_THEMES[fighter.charData.id] || SPECIAL_THEMES.default;
      const aura = this.add.graphics().setDepth(9);
      aura.lineStyle(3.5, theme.mid, 0.85);
      aura.strokeCircle(fighter.x, fighter.y - 115, 58);
      this.tweens.add({
        targets: aura,
        alpha: 0, scaleX: 1.55, scaleY: 1.55, duration: 240,
        onComplete: () => aura.destroy()
      });
    }
    const txt = playerNum === 1 ? this.comboText1 : this.comboText2;
    if (!txt) return;
    const label = count >= 5 ? `${count} HIT\n¡COMBO SUPREMO!` :
                  count >= 3 ? `${count} HIT\n¡COMBO!` :
                               `${count} HIT`;
    txt.setText(label);
    if (this.tweens.isTweening(txt)) this.tweens.killTweensOf(txt);
    txt.setAlpha(1).setScale(1.4);
    this.tweens.add({
      targets: txt,
      scaleX: 1, scaleY: 1,
      duration: 150, ease: 'Back.easeOut',
      onComplete: () => {
        this.time.delayedCall(900, () => {
          this.tweens.add({ targets: txt, alpha: 0, duration: 300 });
        });
      }
    });
    if (count >= 3) this.showJudgeComment('combo');
  }

  updateCPU(dt) {
    if (this.roundOver || this.matchOver) return;
    const cpu = this.fighter2;
    const p1  = this.fighter1;
    if (!cpu.alive) return;

    if (!this.cpuState) {
      this.cpuState = {
        decisionTimer: 0,
        decisionDelay: 0.14,
        moveDir: -1,
        attackCooldown: 0.35,
        blockTimer: 0,
        jumpCooldown: 0
      };
    }
    const ai = this.cpuState;
    if (ai.attackCooldown > 0) ai.attackCooldown -= dt;
    if (ai.jumpCooldown > 0) ai.jumpCooldown -= dt;

    if (!cpu.canAct || cpu.state === 'hurt' || cpu.state === 'ko' || cpu.state === 'victory') {
      return;
    }

    // Mantener bloqueo activo mientras dura la guardia
    if (ai.blockTimer > 0) {
      ai.blockTimer -= dt;
      cpu.vx = 0;
      if (cpu.state !== 'block') cpu.setState('block');
      if (ai.blockTimer <= 0 && cpu.state === 'block') {
        cpu.setState('idle');
      }
      return;
    } else if (cpu.state === 'block' && cpu.blockstun <= 0) {
      cpu.setState('idle');
    }

    const dx = p1.x - cpu.x;
    const dist = Math.abs(dx);
    const dirToP1 = dx >= 0 ? 1 : -1;
    const isClose = dist < 175;
    const isMelee = dist < 132;
    const p1Attacking = (p1.state === 'punch' || p1.state === 'kick' || p1.state === 'special');

    // Reacción rápida ante proyectiles de fuego entrantes
    const incomingFire = this.specialProjectiles.some(p =>
      (p.owner === 1 || p.owner === 3) && Math.abs(p.x - cpu.x) < 250 && Math.sign(p.vx) === Math.sign(cpu.x - p.x)
    );
    if (incomingFire) {
      if (cpu.grounded && ai.jumpCooldown <= 0 && Math.random() < 0.55) {
        cpu.vy = cpu.jumpForce;
        cpu.grounded = false;
        cpu.setState('jump');
        ai.jumpCooldown = 0.85;
        return;
      }
      ai.blockTimer = 0.25;
      cpu.vx = 0;
      cpu.setState('block');
      return;
    }

    // Toma de decisiones periódica (sin congelar la caminata entre ticks)
    ai.decisionTimer += dt;
    if (ai.decisionTimer >= ai.decisionDelay) {
      ai.decisionTimer = 0;
      ai.decisionDelay = 0.12 + Math.random() * 0.14;

      // Bloquear si el jugador ataca de cerca
      if (p1Attacking && isClose && Math.random() < 0.36) {
        ai.blockTimer = 0.22 + Math.random() * 0.14;
        cpu.vx = 0;
        cpu.setState('block');
        return;
      }

      // Lanzar especial a distancia media/larga o corta si está listo
      if (dist > 155 && dist < 680 && cpu.specialCooldown <= 0 && ai.attackCooldown <= 0 && Math.random() < 0.28) {
        this.simulateCPUKey('special');
        ai.attackCooldown = 0.75;
        return;
      }

      // Pelear cuerpo a cuerpo cuando ya está en rango
      if (isMelee && ai.attackCooldown <= 0) {
        const r = Math.random();
        if (cpu.specialCooldown <= 0 && r < 0.16) {
          this.simulateCPUKey('special');
          ai.attackCooldown = 0.78;
        } else if (r < 0.60) {
          this.simulateCPUKey('punch');
          ai.attackCooldown = 0.42 + Math.random() * 0.24;
        } else if (r < 0.92) {
          this.simulateCPUKey('kick');
          ai.attackCooldown = 0.52 + Math.random() * 0.26;
        } else {
          // Breve retroceso táctico para variar el ritmo
          ai.moveDir = -dirToP1;
          ai.attackCooldown = 0.28;
        }
        return;
      }

      // Elegir dirección de desplazamiento: acercarse activamente al jugador
      if (dist > 118) {
        ai.moveDir = dirToP1;
        if (cpu.grounded && ai.jumpCooldown <= 0 && dist > 230 && Math.random() < 0.08) {
          cpu.vy = cpu.jumpForce;
          cpu.grounded = false;
          cpu.setState('jump');
          ai.jumpCooldown = 1.1;
        }
      } else {
        ai.moveDir = 0;
      }
    }

    // Aplicar movimiento continuo en cada frame para acercarse fluido
    if (dist > 118 && ai.moveDir !== 0) {
      cpu.vx = ai.moveDir * cpu.walkSpeed;
      if (cpu.grounded && cpu.state !== 'walk') cpu.setState('walk');
    } else if (dist <= 118 && ai.moveDir === -dirToP1) {
      cpu.vx = ai.moveDir * cpu.walkSpeed * 0.85;
      if (cpu.grounded && cpu.state !== 'walk') cpu.setState('walk');
    } else {
      cpu.vx = 0;
      if (cpu.grounded && cpu.state === 'walk') cpu.setState('idle');
    }
  }

  simulateCPUKey(action) {
    const cpu = this.fighter2;
    if (!cpu.canAct) return;
    if (action === 'punch') cpu.attack('punch');
    else if (action === 'kick') cpu.attack('kick');
    else if (action === 'special' && cpu.specialCooldown <= 0) cpu.attack('special');
    else if (action === 'block') {
      if (cpu.state !== 'block') cpu.setState('block');
      cpu.blockstun = 10;
    }
  }

  createPortraitKOOverlay(x, y, size, depth) {
    const c = this.add.container(x, y).setDepth(depth).setVisible(false);
    const eyeY = -size * 0.13;
    const eyeDx = size * 0.14;
    const xStyle = {
      fontSize: `${Math.max(11, Math.round(size * 0.24))}px`,
      fontFamily: 'Arial Black, Arial',
      fontStyle: 'bold',
      color: '#FF3333',
      stroke: '#FFFFFF',
      strokeThickness: 3
    };
    c.add(this.add.text(-eyeDx, eyeY, '×', xStyle).setOrigin(0.5));
    c.add(this.add.text(eyeDx, eyeY, '×', xStyle).setOrigin(0.5));
    c.add(this.add.text(0, size * 0.28, 'K.O.', {
      fontSize: `${Math.max(10, Math.round(size * 0.20))}px`,
      fontFamily: 'Impact, Arial Black',
      color: '#FFEE44',
      stroke: '#990000',
      strokeThickness: 3
    }).setOrigin(0.5));
    return c;
  }

  createTouchControls(isMobileUA) {
    const pad = this.add.container(0, 0).setDepth(65).setVisible(this.touchControlsEnabled);
    this.touchPadContainer = pad;
    this.touchPadItems = [];

    const showKeyHints = !isMobileUA;
    const restAlpha = showKeyHints ? 0.34 : 0.42;
    this._padRestAlpha = restAlpha;

    const kbd = this.p1Keys;
    const triggerVisualPress = (item, pressedKeyName) => {
      item.flashUntil = Math.max(item.flashUntil, this.time.now + 240);
      if (pressedKeyName && item.keyLbl) {
        item.activeKeyText = pressedKeyName;
      }
      this.tweens.killTweensOf(item.halo);
      item.halo.setScale(1).setAlpha(0.95);
      this.tweens.add({
        targets: item.halo,
        scaleX: 1.75, scaleY: 1.75, alpha: 0, duration: 280, ease: 'Cubic.easeOut'
      });
      this.tweens.killTweensOf(item.btn);
      item.btn.setScale(1.24);
      this.tweens.add({
        targets: item.btn,
        scaleX: 1.06, scaleY: 1.06, duration: 120, ease: 'Back.easeOut'
      });
    };

    const makePadBtn = (x, y, radius, label, keyHint, color, opts) => {
      const btn = this.add.container(x, y).setAlpha(restAlpha);
      const halo = this.add.circle(0, 0, radius + 3, 0xFFD700, 0)
        .setStrokeStyle(4, 0xFFD700, 1)
        .setAlpha(0);
      const circle = this.add.circle(0, 0, radius, color, 0.28)
        .setStrokeStyle(2, 0xFFD700, 0.48)
        .setInteractive({ useHandCursor: true });
      const iconY = showKeyHints ? -7 : 0;
      const txt = this.add.text(0, iconY, label, {
        fontSize: radius >= 35 ? '23px' : '20px',
        fontFamily: 'Arial', fontStyle: 'bold',
        color: '#FFFFFF', stroke: '#000000', strokeThickness: 3.5
      }).setOrigin(0.5);

      const children = [halo, circle, txt];
      let keyLbl = null;
      if (showKeyHints && keyHint) {
        keyLbl = this.add.text(0, 15, keyHint, {
          fontSize: '10.5px', fontFamily: 'Arial Black, Arial', fontStyle: 'bold',
          color: '#FFE885', backgroundColor: 'rgba(10, 14, 28, 0.72)',
          padding: { x: 4, y: 1 }, stroke: '#000000', strokeThickness: 2
        }).setOrigin(0.5);
        children.push(keyLbl);
      }
      btn.add(children);
      pad.add(btn);

      const item = {
        btn, circle, halo, keyLbl, baseKeyHint: keyHint, activeKeyText: null,
        color, opts, flashUntil: 0, wasActive: false
      };
      this.touchPadItems.push(item);

      circle.on('pointerdown', () => {
        AudioManager.unlock();
        if (opts.holdKey) this.touchState[opts.holdKey] = true;
        if (opts.edgeKey) this.touchState[opts.edgeKey] = true;
        triggerVisualPress(item, null);
      });
      const release = () => {
        if (opts.holdKey) this.touchState[opts.holdKey] = false;
      };
      circle.on('pointerup', release);
      circle.on('pointerout', release);
      circle.on('pointercancel', release);
    };

    // Cruceta de movimiento traslúcida y amplia (izquierda)
    makePadBtn(54, H - 128, 34, '◀', 'A / ←', 0x162440, {
      holdKey: 'left',
      codes: { KeyA: 'A', ArrowLeft: '←' },
      keyCheck: () => (kbd.left && kbd.left.isDown) || (kbd.altLeft && kbd.altLeft.isDown) || this.touchState.left
    });
    makePadBtn(178, H - 128, 34, '▶', 'D / →', 0x162440, {
      holdKey: 'right',
      codes: { KeyD: 'D', ArrowRight: '→' },
      keyCheck: () => (kbd.right && kbd.right.isDown) || (kbd.altRight && kbd.altRight.isDown) || this.touchState.right
    });
    makePadBtn(116, H - 184, 34, '▲', 'W / ↑', 0x1e355e, {
      edgeKey: 'jumpEdge',
      codes: { KeyW: 'W', ArrowUp: '↑' },
      keyCheck: () => (kbd.jump && kbd.jump.isDown) || (kbd.altJump && kbd.altJump.isDown) || this.touchState.jumpEdge
    });
    makePadBtn(116, H - 72, 32, '▼', 'S / ↓', 0x162440, {
      holdKey: 'crouch',
      codes: { KeyS: 'S', ArrowDown: '↓' },
      keyCheck: () => (kbd.crouch && kbd.crouch.isDown) || (kbd.altCrouch && kbd.altCrouch.isDown) || this.touchState.crouch
    });

    // Botones de combate traslúcidos y amplios (derecha)
    makePadBtn(W - 196, H - 92, 36, '👊', 'F / J', 0x992200, {
      edgeKey: 'punchEdge',
      codes: { KeyF: 'F', KeyJ: 'J' },
      keyCheck: () => (kbd.punch && kbd.punch.isDown) || (kbd.altPunch && kbd.altPunch.isDown) || this.touchState.punchEdge
    });
    makePadBtn(W - 122, H - 142, 36, '🦶', 'G / K', 0xbb4400, {
      edgeKey: 'kickEdge',
      codes: { KeyG: 'G', KeyK: 'K' },
      keyCheck: () => (kbd.kick && kbd.kick.isDown) || (kbd.altKick && kbd.altKick.isDown) || this.touchState.kickEdge
    });
    makePadBtn(W - 54, H - 86, 33, '🛡️', 'H / L', 0x224477, {
      holdKey: 'block',
      codes: { KeyH: 'H', KeyL: 'L' },
      keyCheck: () => (kbd.block && kbd.block.isDown) || (kbd.altBlock && kbd.altBlock.isDown) || this.touchState.block
    });
    makePadBtn(W - 196, H - 176, 36, '⚡', 'R / U', 0x8822aa, {
      edgeKey: 'specialEdge',
      codes: { KeyR: 'R', KeyU: 'U' },
      keyCheck: () => (kbd.special && kbd.special.isDown) || (kbd.altSpecial && kbd.altSpecial.isDown) || this.touchState.specialEdge
    });

    this._triggerTouchVisualPress = triggerVisualPress;

    // Captura directa de teclado (keydown) en window para que toques rápidos también animen al instante en PC
    this._padKeyHandler = (ev) => {
      if (!this.scene || !this.scene.isActive() || !this.touchControlsEnabled || !this.touchPadItems) return;
      const code = ev.code;
      for (const item of this.touchPadItems) {
        if (item.opts.codes && item.opts.codes[code]) {
          triggerVisualPress(item, item.opts.codes[code]);
        }
      }
    };
    window.addEventListener('keydown', this._padKeyHandler);
  }

  updateTouchControlVisuals() {
    if (!this.touchControlsEnabled || !this.touchPadItems) return;
    const now = this.time.now;
    const restAlpha = this._padRestAlpha || 0.36;
    for (const item of this.touchPadItems) {
      const physicalDown = !!(item.opts.keyCheck && item.opts.keyCheck());
      if (physicalDown && !item.wasActive && this._triggerTouchVisualPress) {
        this._triggerTouchVisualPress(item, null);
      }
      item.wasActive = physicalDown;

      const active = physicalDown || (now < item.flashUntil);
      if (active) {
        item.btn.setAlpha(0.96);
        item.circle.setFillStyle(0xFFD700, 0.78);
        item.circle.setStrokeStyle(3.5, 0xFFFFFF, 1);
        if (item.keyLbl) {
          if (item.activeKeyText) item.keyLbl.setText(item.activeKeyText);
          item.keyLbl.setColor('#FFFFFF').setBackgroundColor('rgba(200, 40, 0, 0.95)');
        }
      } else {
        item.activeKeyText = null;
        item.btn.setAlpha(restAlpha);
        item.circle.setFillStyle(item.color, 0.28);
        item.circle.setStrokeStyle(2, 0xFFD700, 0.48);
        if (item.keyLbl) {
          item.keyLbl.setText(item.baseKeyHint || '');
          item.keyLbl.setColor('#FFE885').setBackgroundColor('rgba(10, 14, 28, 0.72)');
        }
        if (item.btn.scaleX !== 1 && !this.tweens.isTweening(item.btn)) {
          this.tweens.add({ targets: item.btn, scaleX: 1, scaleY: 1, duration: 110, ease: 'Back.easeOut' });
        }
      }
    }
  }

  cleanupScene() {
    if (this._padKeyHandler) {
      window.removeEventListener('keydown', this._padKeyHandler);
      this._padKeyHandler = null;
    }
    if (this._resetTouchOnInterrupt) {
      window.removeEventListener('blur', this._resetTouchOnInterrupt);
      document.removeEventListener('visibilitychange', this._resetTouchOnInterrupt);
      this._resetTouchOnInterrupt = null;
    }
    this.clearIntroSequence();
    this.endJudgeAssist(true);
    AudioManager.stopChefAssistClip();
    this.clearSpecialProjectiles();
    AudioManager.stopMusic(true);
    if (this.ambientTimer) this.ambientTimer.remove();
    if (this.timerEvent) this.timerEvent.remove();
    if (this.fighter1) this.fighter1.destroy();
    if (this.fighter2) this.fighter2.destroy();
  }
}

// ────────────────────────────────────────────
//  SECCIÓN 14 — ESCENA 7: RESULTADO DE LA PELEA
// ────────────────────────────────────────────
class ResultScene extends Phaser.Scene {
  constructor() { super({ key: 'Result' }); }

  init(data) {
    this.resultData = data;
  }

  create() {
    const d = this.resultData;
    this.add.image(W / 2, H / 2, d.stage || 'stage_fire').setTint(0x4a3b55);
    this.add.rectangle(W / 2, H / 2, W, H, 0x0b0816, 0.58);
    AudioManager.playMusic(d.winner === 1 ? 'victory' : 'defeat');
    if (d.winner === 1) AudioManager.playVictoryFanfare();
    else AudioManager.playDefeatSting();

    // Chispas y confeti de celebración en el fondo
    this.time.addEvent({
      delay: 140,
      loop: true,
      callback: () => {
        const colors = [0xFFD700, 0xFF6622, 0x66EEFF, 0xFF55AA, 0xFFFFFF];
        const sx = 80 + Math.random() * (W - 160);
        const dot = this.add.star(sx, H - 10, 5, 3, 7, colors[Math.floor(Math.random() * colors.length)], 0.9).setDepth(1);
        this.tweens.add({
          targets: dot,
          y: 70 + Math.random() * 200,
          x: sx + (Math.random() * 110 - 55),
          angle: 180 + Math.random() * 180,
          alpha: 0,
          duration: 1500 + Math.random() * 900,
          onComplete: () => dot.destroy()
        });
      }
    });

    const winChar = CHARACTERS.find(c => c.id === d.winChar);
    const loseChar = CHARACTERS.find(c => c.id === d.loseChar);
    const winTheme = SPECIAL_THEMES[d.winChar] || SPECIAL_THEMES.default;

    // Título principal
    this.add.text(W / 2, 48, '🏆 ¡VICTORIA CULINARIA! 🏆', {
      fontSize: '50px', fontFamily: 'Impact, Arial Black',
      color: '#FFD700', stroke: '#000', strokeThickness: 7
    }).setOrigin(0.5).setDepth(5);

    // ── PANEL IZQUIERDO / CENTRAL: GANADOR CELEBRANDO ──
    const winPanelX = 430;
    const winCard = this.add.graphics().setDepth(2);
    winCard.fillStyle(0x16122c, 0.88);
    winCard.fillRoundedRect(130, 92, 600, 405, 18);
    winCard.lineStyle(3.5, 0xFFD700);
    winCard.strokeRoundedRect(130, 92, 600, 405, 18);

    // Halo dorado detrás del campeón
    this.add.circle(285, 325, 115, winTheme.outer, 0.22).setDepth(2);
    this.add.circle(285, 325, 78, 0xFFD700, 0.18).setDepth(2);

    // Sprite animado del campeón en pose de celebración
    const winSprite = this.add.sprite(285, 445, 'fighter_' + d.winChar, 7)
      .setOrigin(0.5, 0.953)
      .setScale(1.18)
      .setDepth(4);
    if (this.anims.exists(d.winChar + '_victory')) {
      winSprite.play(d.winChar + '_victory');
    }
    this.tweens.add({
      targets: winSprite,
      y: 428,
      duration: 360,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut'
    });

    // Medallón con retrato centrado del campeón + datos
    this.add.graphics().setDepth(3)
      .fillStyle(winTheme.outer, 0.35)
      .fillRoundedRect(465, 118, 128, 128, 18)
      .lineStyle(4, 0xFFD700)
      .strokeRoundedRect(465, 118, 128, 128, 18);
    this.add.image(529, 182, 'portrait_' + d.winChar).setDisplaySize(122, 122).setDepth(4);

    this.add.text(529, 272, winChar.name, {
      fontSize: '30px', fontFamily: 'Impact, Arial Black',
      color: d.winner === 1 ? '#66BBFF' : '#FF7777',
      stroke: '#000', strokeThickness: 5, align: 'center',
      wordWrap: { width: 320 }
    }).setOrigin(0.5).setDepth(5);

    this.add.text(529, 306, winChar.title, {
      fontSize: '16px', fontFamily: 'Arial', fontStyle: 'bold', color: '#FFD700'
    }).setOrigin(0.5).setDepth(5);

    this.add.text(529, 344, `RONDAS: ${d.p1Wins} — ${d.p2Wins}`, {
      fontSize: '22px', fontFamily: 'Arial', fontStyle: 'bold', color: '#FFFFFF',
      stroke: '#000', strokeThickness: 3
    }).setOrigin(0.5).setDepth(5);

    this.add.text(529, 405, `★ "${winChar.quote}" ★`, {
      fontSize: '15px', fontFamily: 'Arial', fontStyle: 'italic',
      color: '#FFF3B0', align: 'center', wordWrap: { width: 300 }
    }).setOrigin(0.5).setDepth(5);

    // ── PANEL DERECHO: RIVAL EN NOCAUT ──
    const koCardX = 960;
    const koCard = this.add.graphics().setDepth(2);
    koCard.fillStyle(0x231018, 0.90);
    koCard.fillRoundedRect(760, 92, 400, 405, 18);
    koCard.lineStyle(3, 0xFF4444);
    koCard.strokeRoundedRect(760, 92, 400, 405, 18);

    this.add.text(koCardX, 124, '💫 ¡NOCAUT! 💫', {
      fontSize: '28px', fontFamily: 'Impact, Arial Black',
      color: '#FF5555', stroke: '#000', strokeThickness: 4
    }).setOrigin(0.5).setDepth(5);

    // Retrato del perdedor con expresión de Nocaut (ojos × × + estrellas girando)
    this.add.graphics().setDepth(3)
      .fillStyle(0x160a12, 1)
      .fillRoundedRect(koCardX - 66, 154, 132, 132, 16)
      .lineStyle(3, 0xAA3344)
      .strokeRoundedRect(koCardX - 66, 154, 132, 132, 16);

    const losePortrait = this.add.image(koCardX, 220, 'portrait_' + d.loseChar)
      .setDisplaySize(124, 124)
      .setTint(0x8899BB)
      .setAngle(-6)
      .setDepth(4);

    // Ojos × ×, boca mareada y vendaje de nocaut sobre el rostro centrado
    const koFace = this.add.container(koCardX, 220).setAngle(-6).setDepth(6);
    const eyeStyle = {
      fontSize: '28px', fontFamily: 'Arial Black, Arial', fontStyle: 'bold',
      color: '#FF3333', stroke: '#FFFFFF', strokeThickness: 4
    };
    koFace.add(this.add.text(-18, -16, '×', eyeStyle).setOrigin(0.5));
    koFace.add(this.add.text(18, -16, '×', eyeStyle).setOrigin(0.5));
    koFace.add(this.add.text(0, 14, '〰', {
      fontSize: '22px', fontFamily: 'Arial', fontStyle: 'bold',
      color: '#FFCCCC', stroke: '#000', strokeThickness: 3
    }).setOrigin(0.5));

    // Estrellas mareadas orbitando sobre el retrato de nocaut
    const koStars = [0, 1, 2].map(i =>
      this.add.text(koCardX, 154, '★', {
        fontSize: '22px', fontFamily: 'Arial', fontStyle: 'bold',
        color: i % 2 === 0 ? '#FFD700' : '#FFFFFF', stroke: '#000', strokeThickness: 3
      }).setOrigin(0.5).setDepth(7)
    );
    let koAng = 0;
    this.time.addEvent({
      delay: 32,
      loop: true,
      callback: () => {
        koAng += 0.14;
        koStars.forEach((st, idx) => {
          const a = koAng + idx * ((Math.PI * 2) / 3);
          st.setPosition(koCardX + Math.cos(a) * 52, 160 + Math.sin(a) * 12);
        });
      }
    });

    this.add.text(koCardX, 308, loseChar ? loseChar.name : 'Rival', {
      fontSize: '22px', fontFamily: 'Impact, Arial Black',
      color: '#CCCCCC', stroke: '#000', strokeThickness: 4
    }).setOrigin(0.5).setDepth(5);

    this.add.text(koCardX, 336, 'FUERA DE COMBATE', {
      fontSize: '12px', fontFamily: 'Arial', fontStyle: 'bold',
      color: '#FF8888', backgroundColor: '#440011', padding: { x: 10, y: 4 }
    }).setOrigin(0.5).setDepth(5);

    // Mini sprite caído en postura K.O.
    const loseSprite = this.add.sprite(koCardX, 418, 'fighter_' + d.loseChar, loseChar && loseChar.frameCount >= 12 ? 11 : 3)
      .setScale(0.62)
      .setTint(0x8899BB)
      .setDepth(4);
    if (loseChar && loseChar.frameCount < 12) {
      loseSprite.setAngle(-85);
    }

    // Comentario de los Chefs con retrato
    const chefsList = ['yann', 'fernanda', 'juanma'];
    const chosenChef = chefsList[Math.floor(Math.random() * chefsList.length)];
    const chefObj = CHEFS_PANEL[chosenChef];

    const verdictBox = this.add.container(W / 2, H - 122).setDepth(5);
    const vBg = this.add.graphics();
    vBg.fillStyle(0x1a1a2e, 0.92);
    vBg.fillRoundedRect(-420, -30, 840, 60, 12);
    vBg.lineStyle(3, 0xFFD700);
    vBg.strokeRoundedRect(-420, -30, 840, 60, 12);
    verdictBox.add(vBg);

    const jImg = this.add.image(-380, 0, 'judge_' + chosenChef).setDisplaySize(50, 50);
    verdictBox.add(jImg);

    const vText = this.add.text(-340, 0, `${chefObj.name}: "${winChar.name} demostró un sazón superior. ¡Plato impecable!"`, {
      fontSize: '15px', fontFamily: 'Arial', fontStyle: 'bold', color: '#FFD700', wordWrap: { width: 730 }
    }).setOrigin(0, 0.5);
    verdictBox.add(vText);

    // Botones de acción
    const rematchBtn = this.add.text(W / 2 - 140, H - 46, '🔄 REVANCHA [ENTER]', {
      fontSize: '20px', fontFamily: 'Arial', fontStyle: 'bold',
      color: '#FFF', backgroundColor: '#CC2200', padding: { x: 20, y: 10 }
    }).setOrigin(0.5).setDepth(6).setInteractive({ useHandCursor: true });

    const menuBtn = this.add.text(W / 2 + 150, H - 46, '📋 MENÚ PRINCIPAL', {
      fontSize: '20px', fontFamily: 'Arial', fontStyle: 'bold',
      color: '#FFF', backgroundColor: '#225588', padding: { x: 20, y: 10 }
    }).setOrigin(0.5).setDepth(6).setInteractive({ useHandCursor: true });

    rematchBtn.on('pointerdown', () => {
      AudioManager.playMenuConfirm();
      this.scene.start('Fight', {
        p1Char: d.p1Char, p2Char: d.p2Char, stage: d.stage, cpuMode: true
      });
    });

    menuBtn.on('pointerdown', () => {
      AudioManager.playMenuBack();
      this.scene.start('MainMenu');
    });

    this.input.keyboard.on('keydown-ENTER', () => {
      AudioManager.playMenuConfirm();
      this.scene.start('Fight', {
        p1Char: d.p1Char, p2Char: d.p2Char, stage: d.stage, cpuMode: true
      });
    });
    this.input.keyboard.on('keydown-ESC', () => {
      AudioManager.playMenuBack();
      this.scene.start('MainMenu');
    });
  }
}

// ────────────────────────────────────────────
//  SECCIÓN 15 — INICIALIZACIÓN DE PHASER
// ────────────────────────────────────────────
const gameConfig = {
  type: Phaser.AUTO,
  width: W,
  height: H,
  parent: 'game-container',
  backgroundColor: '#0a0a1a',
  input: {
    activePointers: 3
  },
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
    width: W,
    height: H
  },
  scene: [
    BootScene,
    TitleScene,
    MainMenuScene,
    CharSelectScene,
    StageSelectScene,
    FightScene,
    ResultScene
  ],
  fps: { target: 60, forceSetTimeOut: false },
  render: { pixelArt: false, antialias: true }
};

window.addEventListener('load', () => {
  window.masterChillGame = new Phaser.Game(gameConfig);
  window.masterChillAudio = AudioManager;
  window.masterChillSoundFX = AudioManager;
  const syncScale = () => {
    if (typeof window.__syncMasterChillViewport === 'function') {
      window.__syncMasterChillViewport();
    }
    if (window.masterChillGame && window.masterChillGame.scale) {
      window.masterChillGame.scale.refresh();
    }
  };
  syncScale();
  window.addEventListener('resize', syncScale, { passive: true });
  window.addEventListener('orientationchange', () => {
    setTimeout(syncScale, 60);
    setTimeout(syncScale, 220);
    setTimeout(syncScale, 480);
  }, { passive: true });
  if (window.visualViewport) {
    window.visualViewport.addEventListener('resize', syncScale, { passive: true });
  }
});

})();
