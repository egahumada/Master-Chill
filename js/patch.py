#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Patch script: aplica todas las mejoras a masterchill.js
"""

import re

PATH = r'C:\Users\aa89943\.gemini\antigravity\scratch\Master-Chill\js\masterchill.js'

with open(PATH, 'r', encoding='utf-8') as f:
    code = f.read()

original_len = len(code)

# ==============================================================
# PARCHE 1: Ampliar JUDGE_LINES con más frases + categoría combo
# ==============================================================
OLD_JUDGE_LINES = '''const JUDGE_LINES = {
  start: [
    { judge: 'yann', text: '¡Que empiece el duelo! Quiero ver carácter en esa plancha.' },
    { judge: 'fernanda', text: '¡Hoy se cocina con garra! Demuestren de qué están hechos.' },
    { judge: 'juanma', text: '¡Señores, esto es Master-Chill, aquí no hay perdón para el mal sazón!' }
  ],
  hit: [
    { judge: 'yann', text: '¡Mon dieu! ¡Ese golpe fue más duro que un pan duro de tres semanas!' },
    { judge: 'fernanda', text: '¡Eso sí que tuvo picardía! ¡Golpe bien sazonado!' },
    { judge: 'juanma', text: '¡Le dio vuelta la tortilla por completo!' },
    { judge: 'yann', text: '¡Ojo con la defensa, chef! ¡La cocina no espera a nadie!' },
    { judge: 'fernanda', text: '¡Qué combinación! ¡Eso estuvo impecable!' },
    { judge: 'juanma', text: '¡Se le quemó el plato al rival con ese combo!' }
  ],
  special: [
    { judge: 'yann', text: '¡ATAQUE ESPECIAL! ¡Voilà, eso es cocina de alta técnica!' },
    { judge: 'fernanda', text: '¡Espectacular! ¡Sacó la receta secreta de la abuela!' },
    { judge: 'juanma', text: '¡Qué emplatado de combo más explosivo!' }
  ],
  block: [
    { judge: 'yann', text: '¡Buena tapa de olla! ¡Pero bloquear no sirve para ganar!' },
    { judge: 'fernanda', text: '¡Se protegió justo a tiempo, qué reflejos!' },
    { judge: 'juanma', text: '¡Escudo de acero inoxidable, nada pasa!' }
  ],
  ko: [
    { judge: 'yann', text: '\u00a1C\u2019est fini! \u00a1Plato terminado y rival servido en bandeja!' },
    { judge: 'fernanda', text: '¡K.O.! ¡Una victoria contundente con estrella culinaria!' },
    { judge: 'juanma', text: '¡A lavar los platos! ¡Tenemos un ganador indiscutido!' }
  ],
  timeout: [
    { judge: 'yann', text: '¡Tiempo cumplido! ¡Manos arriba, el jurado deliberará!' },
    { judge: 'fernanda', text: '¡Se acabó el tiempo en la cocina! Veamos quién resistió mejor.' },
    { judge: 'juanma', text: '¡Sonó la campana! ¡La decisión está tomada!' }
  ]
};'''

NEW_JUDGE_LINES = '''const JUDGE_LINES = {
  start: [
    { judge: 'yann', text: '¡Que empiece el duelo! Quiero ver carácter en esa plancha.' },
    { judge: 'fernanda', text: '¡Hoy se cocina con garra! Demuestren de qué están hechos.' },
    { judge: 'juanma', text: '¡Señores, esto es Master-Chill, aquí no hay perdón para el mal sazón!' },
    { judge: 'yann', text: '¡Vamos, chefs! ¡La cocina de competencia no tiene piedad!' },
    { judge: 'fernanda', text: '¡Que fluya el adrenalín culinario! ¡Esta pelea es épica!' },
    { judge: 'juanma', text: '¡Tres... dos... uno... ¡A COCINAR SIN CUARTEL!' },
    { judge: 'yann', text: '¡El honor del delantal blanco está en juego, señores!' },
    { judge: 'fernanda', text: '¡Que el mejor chef gane esta batalla de sabores!' }
  ],
  hit: [
    { judge: 'yann', text: '¡Mon dieu! ¡Ese golpe fue más duro que un pan duro de tres semanas!' },
    { judge: 'fernanda', text: '¡Eso sí que tuvo picardía! ¡Golpe bien sazonado!' },
    { judge: 'juanma', text: '¡Le dio vuelta la tortilla por completo!' },
    { judge: 'yann', text: '¡Ojo con la defensa, chef! ¡La cocina no espera a nadie!' },
    { judge: 'fernanda', text: '¡Qué combinación! ¡Eso estuvo impecable!' },
    { judge: 'juanma', text: '¡Se le quemó el plato al rival con ese combo!' },
    { judge: 'yann', text: '¡Sacré bleu! ¡Eso duele más que el picante de la abuela!' },
    { judge: 'fernanda', text: '¡Puro sabor y potencia en ese golpe, chef!' },
    { judge: 'juanma', text: '¡Ja! ¡Le faltó condimento a esa defensa!' },
    { judge: 'yann', text: '¡Excelente técnica! ¡Golpe con cuerpo y alma culinaria!' },
    { judge: 'fernanda', text: '¡Eso fue más rápido que cortar cebolla juliana!' },
    { judge: 'juanma', text: '¡El pobre se pegó un porrazo gourmet de los buenos!' }
  ],
  special: [
    { judge: 'yann', text: '¡ATAQUE ESPECIAL! ¡Voilà, eso es cocina de alta técnica!' },
    { judge: 'fernanda', text: '¡Espectacular! ¡Sacó la receta secreta de la abuela!' },
    { judge: 'juanma', text: '¡Qué emplatado de combo más explosivo!' },
    { judge: 'yann', text: '¡Incroyable! ¡Eso fue un Michelin de golpes de alto vuelo!' },
    { judge: 'fernanda', text: '¡EL ESPECIAL! ¡Eso requirió paciencia y dedicación total!' },
    { judge: 'juanma', text: '¡LA TÉCNICA SUPREMA! ¡Este chef no se rinde jamás!' },
    { judge: 'yann', text: '¡Tres estrellas para ese movimiento culinario maestro!' }
  ],
  block: [
    { judge: 'yann', text: '¡Buena tapa de olla! ¡Pero bloquear no sirve para ganar!' },
    { judge: 'fernanda', text: '¡Se protegió justo a tiempo, qué reflejos!' },
    { judge: 'juanma', text: '¡Escudo de acero inoxidable, nada pasa!' },
    { judge: 'yann', text: '¡Eso sí que fue una guardia de hierro fundido profesional!' },
    { judge: 'fernanda', text: '¡Bloqueo perfecto! ¡Como la costra dorada de un croissant!' },
    { judge: 'juanma', text: '¡Ni el hacha de un vikingo rompería esa defensa!' }
  ],
  ko: [
    { judge: 'yann', text: '\u00a1C\u2019est fini! \u00a1Plato terminado y rival servido en bandeja!' },
    { judge: 'fernanda', text: '¡K.O.! ¡Una victoria contundente con estrella culinaria!' },
    { judge: 'juanma', text: '¡A lavar los platos! ¡Tenemos un ganador indiscutido!' },
    { judge: 'yann', text: '¡Noqueado con elegancia francesa! ¡Qué exquisito final!' },
    { judge: 'fernanda', text: '¡Ha caído como un soufflé mal preparado! ¡K.O. definitivo!' },
    { judge: 'juanma', text: '¡Paf! ¡Al suelo como un pastel de cumpleaños sin harina!' },
    { judge: 'yann', text: '¡El perdedor ha sido eliminado de la cocina de competencia!' }
  ],
  timeout: [
    { judge: 'yann', text: '¡Tiempo cumplido! ¡Manos arriba, el jurado deliberará!' },
    { judge: 'fernanda', text: '¡Se acabó el tiempo en la cocina! Veamos quién resistió mejor.' },
    { judge: 'juanma', text: '¡Sonó la campana! ¡La decisión está tomada!' },
    { judge: 'yann', text: '¡Fin del tiempo! Le plus résistant aura gagné.' },
    { judge: 'fernanda', text: '¡Se terminó la ronda! ¡Los puntos dictarán el veredicto!' }
  ],
  combo: [
    { judge: 'juanma', text: '¡COMBO! ¡Eso es cocina en cadena, sin parar ni respirar!' },
    { judge: 'fernanda', text: '¡Encadenado brutal! ¡Como una receta de varios tiempos!' },
    { judge: 'yann', text: '¡Un combo digno de los mejores restaurantes del mundo!' },
    { judge: 'juanma', text: '¡No para! ¡Es una metralleta culinaria imparable!' },
    { judge: 'fernanda', text: '¡Golpe tras golpe! ¡Este chef es un demoledor con mandil!' }
  ]
};'''

if OLD_JUDGE_LINES in code:
    code = code.replace(OLD_JUDGE_LINES, NEW_JUDGE_LINES)
    print('PARCHE 1 OK: JUDGE_LINES ampliado')
else:
    print('PARCHE 1 FALLÓ: no se encontró el bloque JUDGE_LINES exacto')
    # Try to find the approximate location
    idx = code.find('const JUDGE_LINES')
    print(f'  JUDGE_LINES encontrado en idx={idx}')
    print(f'  Fragmento: {repr(code[idx:idx+100])}')

# ==============================================================
# PARCHE 2: Agregar modo CPU (1P vs CPU) a MainMenu
# Buscar el bloque de botones del menú principal y agregar un botón 1P
# ==============================================================

OLD_MENU_BUTTONS = '''    const vsBtn = this.add.text(W / 2, H / 2 - 20, '⚔️  VS — DOS JUGADORES', {
      fontSize: '30px', fontFamily: 'Impact, Arial Black',
      color: '#FFF', backgroundColor: '#CC2200', padding: { x: 30, y: 14 }
    }).setOrigin(0.5).setInteractive({ useHandCursor: true });
    vsBtn.on('pointerover', () => vsBtn.setScale(1.06));
    vsBtn.on('pointerout', () => vsBtn.setScale(1));
    vsBtn.on('pointerdown', () => this.scene.start('CharSelect'));'''

NEW_MENU_BUTTONS = '''    const vsBtn = this.add.text(W / 2, H / 2 - 60, '⚔️  VS — DOS JUGADORES', {
      fontSize: '30px', fontFamily: 'Impact, Arial Black',
      color: '#FFF', backgroundColor: '#CC2200', padding: { x: 30, y: 14 }
    }).setOrigin(0.5).setInteractive({ useHandCursor: true });
    vsBtn.on('pointerover', () => vsBtn.setScale(1.06));
    vsBtn.on('pointerout', () => vsBtn.setScale(1));
    vsBtn.on('pointerdown', () => this.scene.start('CharSelect'));

    const cpuBtn = this.add.text(W / 2, H / 2 + 20, '🤖  1P vs CPU', {
      fontSize: '28px', fontFamily: 'Impact, Arial Black',
      color: '#FFF', backgroundColor: '#226633', padding: { x: 30, y: 12 }
    }).setOrigin(0.5).setInteractive({ useHandCursor: true });
    cpuBtn.on('pointerover', () => cpuBtn.setScale(1.06));
    cpuBtn.on('pointerout', () => cpuBtn.setScale(1));
    cpuBtn.on('pointerdown', () => this.scene.start('CharSelect', { cpuMode: true }));'''

if OLD_MENU_BUTTONS in code:
    code = code.replace(OLD_MENU_BUTTONS, NEW_MENU_BUTTONS)
    print('PARCHE 2 OK: botón CPU en MainMenu')
else:
    print('PARCHE 2 FALLÓ: no se encontró el bloque de botones del menú')
    idx = code.find('VS — DOS JUGADORES')
    print(f'  "VS — DOS JUGADORES" en idx={idx}')

# ==============================================================
# PARCHE 3: Pasar cpuMode desde CharSelect a StageSelect -> FightScene
# ==============================================================

OLD_CHARSELECT_INIT = '''  create() {
    this.add.rectangle(W / 2, H / 2, W, H, 0x10101c);'''

NEW_CHARSELECT_INIT = '''  init(data) {
    this.cpuMode = data && data.cpuMode ? true : false;
  }

  create() {
    this.add.rectangle(W / 2, H / 2, W, H, 0x10101c);'''

if OLD_CHARSELECT_INIT in code:
    code = code.replace(OLD_CHARSELECT_INIT, NEW_CHARSELECT_INIT)
    print('PARCHE 3 OK: init() agregado a CharSelectScene')
else:
    print('PARCHE 3 FALLÓ')

# ==============================================================
# PARCHE 4: Pasar cpuMode en goToStageSelect
# ==============================================================

OLD_GOTO = '''  goToStageSelect() {
    this.scene.start('StageSelect', {
      p1Char: CHARACTERS[this.p1Choice].id,
      p2Char: CHARACTERS[this.p2Choice].id
    });
  }'''

NEW_GOTO = '''  goToStageSelect() {
    this.scene.start('StageSelect', {
      p1Char: CHARACTERS[this.p1Choice].id,
      p2Char: CHARACTERS[this.p2Choice].id,
      cpuMode: this.cpuMode
    });
  }'''

if OLD_GOTO in code:
    code = code.replace(OLD_GOTO, NEW_GOTO)
    print('PARCHE 4 OK: cpuMode pasado en goToStageSelect')
else:
    print('PARCHE 4 FALLÓ')

# ==============================================================
# PARCHE 5: StageSelectScene.init() — recibir cpuMode
# ==============================================================

OLD_STAGE_INIT = '''  init(data) {
    this.p1Char = data.p1Char || 'don_hugo';
    this.p2Char = data.p2Char || 'kenny';
  }'''

NEW_STAGE_INIT = '''  init(data) {
    this.p1Char = data.p1Char || 'don_hugo';
    this.p2Char = data.p2Char || 'kenny';
    this.cpuMode = data.cpuMode || false;
  }'''

if OLD_STAGE_INIT in code:
    code = code.replace(OLD_STAGE_INIT, NEW_STAGE_INIT)
    print('PARCHE 5 OK: StageSelectScene.init recibe cpuMode')
else:
    print('PARCHE 5 FALLÓ')

# ==============================================================
# PARCHE 6: StageSelectScene.startCombat() — pasar cpuMode
# ==============================================================

OLD_START_COMBAT = '''  startCombat() {
    this.scene.start('Fight', {
      p1Char: this.p1Char,
      p2Char: this.p2Char,
      stage: STAGES[this.currentStageIdx].id
    });
  }'''

NEW_START_COMBAT = '''  startCombat() {
    this.scene.start('Fight', {
      p1Char: this.p1Char,
      p2Char: this.p2Char,
      stage: STAGES[this.currentStageIdx].id,
      cpuMode: this.cpuMode
    });
  }'''

if OLD_START_COMBAT in code:
    code = code.replace(OLD_START_COMBAT, NEW_START_COMBAT)
    print('PARCHE 6 OK: startCombat pasa cpuMode')
else:
    print('PARCHE 6 FALLÓ')

# ==============================================================
# PARCHE 7: FightScene.init() — recibir cpuMode
# ==============================================================

OLD_FIGHT_INIT = '''  init(data) {
    this.p1CharId = data.p1Char || 'don_hugo';
    this.p2CharId = data.p2Char || 'kenny';
    this.stageKey = data.stage || 'stage_kitchen';
  }'''

NEW_FIGHT_INIT = '''  init(data) {
    this.p1CharId = data.p1Char || 'don_hugo';
    this.p2CharId = data.p2Char || 'kenny';
    this.stageKey = data.stage || 'stage_kitchen';
    this.cpuMode = data.cpuMode || false;
  }'''

if OLD_FIGHT_INIT in code:
    code = code.replace(OLD_FIGHT_INIT, NEW_FIGHT_INIT)
    print('PARCHE 7 OK: FightScene.init recibe cpuMode')
else:
    print('PARCHE 7 FALLÓ')

# ==============================================================
# PARCHE 8: FightScene.create() — añadir banner CPU y activar IA
# ==============================================================

OLD_CREATE_END = '''    this.startRoundIntro();
  }'''

NEW_CREATE_END = '''    // CPU banner
    if (this.cpuMode) {
      this.add.text(W / 2, 86, '🤖 MODO CPU', {
        fontSize: '14px', fontFamily: 'Arial', fontStyle: 'bold',
        color: '#AAFFAA', stroke: '#000', strokeThickness: 2
      }).setOrigin(0.5).setDepth(16);
    }

    // HUD de Combo
    this.comboText1 = this.add.text(220, H / 2 - 20, '', {
      fontSize: '48px', fontFamily: 'Impact, Arial Black',
      color: '#FFD700', stroke: '#000', strokeThickness: 6
    }).setOrigin(0.5).setDepth(60).setAlpha(0);

    this.comboText2 = this.add.text(W - 220, H / 2 - 20, '', {
      fontSize: '48px', fontFamily: 'Impact, Arial Black',
      color: '#FF6666', stroke: '#000', strokeThickness: 6
    }).setOrigin(0.5).setDepth(60).setAlpha(0);

    this.startRoundIntro();
  }'''

if OLD_CREATE_END in code:
    code = code.replace(OLD_CREATE_END, NEW_CREATE_END)
    print('PARCHE 8 OK: banner CPU + comboText añadidos')
else:
    print('PARCHE 8 FALLÓ')
    idx = code.find('this.startRoundIntro();')
    print(f'  startRoundIntro en idx={idx}')

# ==============================================================
# PARCHE 9: Crear barras ghost de vida en createHUD()
# ==============================================================

OLD_HUD_BARS = '''    this.p1HealthBar = this.add.graphics().setDepth(12);
    this.p2HealthBar = this.add.graphics().setDepth(12);'''

NEW_HUD_BARS = '''    // Barra "ghost" (retraso visual de daño)
    this.p1GhostBar = this.add.graphics().setDepth(11);
    this.p2GhostBar = this.add.graphics().setDepth(11);
    this.p1GhostHealth = 100;
    this.p2GhostHealth = 100;

    this.p1HealthBar = this.add.graphics().setDepth(12);
    this.p2HealthBar = this.add.graphics().setDepth(12);'''

if OLD_HUD_BARS in code:
    code = code.replace(OLD_HUD_BARS, NEW_HUD_BARS)
    print('PARCHE 9 OK: ghost bars creadas')
else:
    print('PARCHE 9 FALLÓ')

# ==============================================================
# PARCHE 10: updateHUD() — dibujar ghost bars y combo
# ==============================================================

OLD_UPDATEHUD = '''  updateHUD() {
    const barW = 420, barH = 30;
    const hudY = 28;

    this.p1HealthBar.clear();
    const p1Pct = this.fighter1.health / this.fighter1.maxHealth;
    const p1Col = p1Pct > 0.5 ? 0x22CC44 : p1Pct > 0.25 ? 0xCCAA22 : 0xCC2222;
    this.p1HealthBar.fillStyle(p1Col);
    this.p1HealthBar.fillRect(74, hudY, barW * p1Pct, barH);

    this.p2HealthBar.clear();
    const p2Pct = this.fighter2.health / this.fighter2.maxHealth;
    const p2Col = p2Pct > 0.5 ? 0x22CC44 : p2Pct > 0.25 ? 0xCCAA22 : 0xCC2222;
    this.p2HealthBar.fillStyle(p2Col);
    const p2BarX = W - 74 - barW;
    this.p2HealthBar.fillRect(p2BarX + barW * (1 - p2Pct), hudY, barW * p2Pct, barH);

    if (this.fighter1.specialCooldown > 0) {
      this.p1SpecialText.setText(`Especial: ${Math.ceil(this.fighter1.specialCooldown / 60)}s`);
      this.p1SpecialText.setColor('#888');
    } else {
      this.p1SpecialText.setText('★ ESPECIAL LISTO [R]');
      this.p1SpecialText.setColor('#FFD700');
    }

    if (this.fighter2.specialCooldown > 0) {
      this.p2SpecialText.setText(`Especial: ${Math.ceil(this.fighter2.specialCooldown / 60)}s`);
      this.p2SpecialText.setColor('#888');
    } else {
      this.p2SpecialText.setText('★ ESPECIAL LISTO [Num0/U]');
      this.p2SpecialText.setColor('#FFD700');
    }
  }'''

NEW_UPDATEHUD = '''  updateHUD() {
    const barW = 420, barH = 30;
    const hudY = 28;

    // Fade ghost bars toward real value
    this.p1GhostHealth = Math.max(this.fighter1.health, this.p1GhostHealth - 0.35);
    this.p2GhostHealth = Math.max(this.fighter2.health, this.p2GhostHealth - 0.35);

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

    if (this.fighter1.specialCooldown > 0) {
      const pct = 1 - (this.fighter1.specialCooldown / ATTACK_DATA.special.cooldown);
      this.p1SpecialText.setText(`Especial: ${Math.ceil(this.fighter1.specialCooldown / 60)}s [${'█'.repeat(Math.floor(pct*10))}${'░'.repeat(10-Math.floor(pct*10))}]`);
      this.p1SpecialText.setColor('#888');
    } else {
      this.p1SpecialText.setText('★ ESPECIAL LISTO [R]');
      this.p1SpecialText.setColor('#FFD700');
    }

    if (this.fighter2.specialCooldown > 0) {
      const pct = 1 - (this.fighter2.specialCooldown / ATTACK_DATA.special.cooldown);
      this.p2SpecialText.setText(`[${'█'.repeat(Math.floor(pct*10))}${'░'.repeat(10-Math.floor(pct*10))}] ${Math.ceil(this.fighter2.specialCooldown / 60)}s :Especial`);
      this.p2SpecialText.setColor('#888');
    } else {
      this.p2SpecialText.setText('★ ESPECIAL LISTO [Num0/U]');
      this.p2SpecialText.setColor('#FFD700');
    }
  }'''

if OLD_UPDATEHUD in code:
    code = code.replace(OLD_UPDATEHUD, NEW_UPDATEHUD)
    print('PARCHE 10 OK: updateHUD con ghost bar y cooldown visual')
else:
    print('PARCHE 10 FALLÓ')

# ==============================================================
# PARCHE 11: checkCombat() — mostrar combo counter visual
# ==============================================================

OLD_COMBO_HIT1 = '''        if (res === 'hit') {
          this.showJudgeComment(hb1.type === 'special' ? 'special' : 'hit');
          this.fighter1.comboCount++;
          this.fighter1.comboTimer = 35;'''

NEW_COMBO_HIT1 = '''        if (res === 'hit') {
          this.showJudgeComment(hb1.type === 'special' ? 'special' : 'hit');
          this.fighter1.comboCount++;
          this.fighter1.comboTimer = 35;
          this.showComboHit(1, this.fighter1.comboCount);'''

if OLD_COMBO_HIT1 in code:
    code = code.replace(OLD_COMBO_HIT1, NEW_COMBO_HIT1)
    print('PARCHE 11a OK: combo visual P1')
else:
    print('PARCHE 11a FALLÓ')

OLD_COMBO_HIT2 = '''        if (res === 'hit') {
          this.showJudgeComment(hb2.type === 'special' ? 'special' : 'hit');
          this.fighter2.comboCount++;
          this.fighter2.comboTimer = 35;'''

NEW_COMBO_HIT2 = '''        if (res === 'hit') {
          this.showJudgeComment(hb2.type === 'special' ? 'special' : 'hit');
          this.fighter2.comboCount++;
          this.fighter2.comboTimer = 35;
          this.showComboHit(2, this.fighter2.comboCount);'''

if OLD_COMBO_HIT2 in code:
    code = code.replace(OLD_COMBO_HIT2, NEW_COMBO_HIT2)
    print('PARCHE 11b OK: combo visual P2')
else:
    print('PARCHE 11b FALLÓ')

# ==============================================================
# PARCHE 12: Agregar método showComboHit() y updateCPU() a FightScene
# ==============================================================

OLD_SHUTDOWN = '''  shutdown() {
    if (this.fighter1) this.fighter1.destroy();
    if (this.fighter2) this.fighter2.destroy();
    if (this.timerEvent) this.timerEvent.remove();
  }
}'''

NEW_SHUTDOWN = '''  showComboHit(playerNum, count) {
    if (count < 2) return;
    const txt = playerNum === 1 ? this.comboText1 : this.comboText2;
    if (!txt) return;
    const label = count >= 5 ? `${count} HIT\\n¡COMBO SUPREMO!` :
                  count >= 3 ? `${count} HIT\\n¡COMBO!` :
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
    if (!this.cpuMode || this.roundOver || this.matchOver) return;
    const cpu = this.fighter2;
    const p1  = this.fighter1;
    if (!cpu.alive || !cpu.canAct) return;

    // Acumular tiempo de decisión
    this.cpuTimer = (this.cpuTimer || 0) + dt;
    if (this.cpuTimer < (this.cpuDecisionDelay || 0.18)) return;
    this.cpuTimer = 0;
    this.cpuDecisionDelay = 0.12 + Math.random() * 0.14;

    const dist = Math.abs(cpu.x - p1.x);
    const isClose = dist < 130;
    const isVeryClose = dist < 72;
    const hpRatio = cpu.health / cpu.maxHealth;
    const p1Attacking = (p1.state === 'punch' || p1.state === 'kick' || p1.state === 'special');

    // Bloquear si el rival ataca de cerca
    if (p1Attacking && isClose && Math.random() < 0.4) {
      this.simulateCPUKey('block');
      return;
    }

    // Especial si está disponible y el rival está cerca
    if (isClose && cpu.specialCooldown <= 0 && Math.random() < 0.07) {
      this.simulateCPUKey('special');
      return;
    }

    // Atacar si está cerca
    if (isVeryClose) {
      const r = Math.random();
      if (r < 0.5) this.simulateCPUKey('punch');
      else if (r < 0.85) this.simulateCPUKey('kick');
      return;
    }

    // Acercarse al rival
    if (dist > 90) {
      if (cpu.x > p1.x) {
        cpu.vx = -cpu.walkSpeed;
        if (cpu.grounded && cpu.state !== 'walk') cpu.setState('walk');
      } else {
        cpu.vx = cpu.walkSpeed;
        if (cpu.grounded && cpu.state !== 'walk') cpu.setState('walk');
      }
      // Salto ocasional para variedad
      if (cpu.grounded && Math.random() < 0.015) {
        cpu.vy = cpu.jumpForce;
        cpu.grounded = false;
        cpu.setState('jump');
      }
    } else {
      if (cpu.grounded && cpu.state === 'walk') cpu.setState('idle');
      cpu.vx = 0;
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
      cpu.blockstun = 8;
    }
  }

  shutdown() {
    if (this.fighter1) this.fighter1.destroy();
    if (this.fighter2) this.fighter2.destroy();
    if (this.timerEvent) this.timerEvent.remove();
  }
}'''

if OLD_SHUTDOWN in code:
    code = code.replace(OLD_SHUTDOWN, NEW_SHUTDOWN)
    print('PARCHE 12 OK: showComboHit + updateCPU + simulateCPUKey añadidos')
else:
    print('PARCHE 12 FALLÓ')

# ==============================================================
# PARCHE 13: FightScene.update() — llamar updateCPU
# ==============================================================

OLD_UPDATE_LOOP = '''    if (!this.roundOver) {
      this.fighter1.update(dt, this.p1Keys, this.fighter2);
      this.fighter2.update(dt, this.p2Keys, this.fighter1);
      this.checkCombat();
      this.pushApart();
    }'''

NEW_UPDATE_LOOP = '''    if (!this.roundOver) {
      this.updateCPU(dt);
      this.fighter1.update(dt, this.p1Keys, this.fighter2);
      // En modo CPU, p2Keys se ignoran (CPU controla directo)
      if (!this.cpuMode) {
        this.fighter2.update(dt, this.p2Keys, this.fighter1);
      } else {
        this.fighter2.update(dt, {}, this.fighter1);
      }
      this.checkCombat();
      this.pushApart();
    }'''

if OLD_UPDATE_LOOP in code:
    code = code.replace(OLD_UPDATE_LOOP, NEW_UPDATE_LOOP)
    print('PARCHE 13 OK: update() llama updateCPU')
else:
    print('PARCHE 13 FALLÓ')

# ==============================================================
# PARCHE 14: ResultScene — revancha y menú en modo CPU
# ==============================================================

OLD_REMATCH = '''    rematchBtn.on('pointerdown', () => {
      this.scene.start('Fight', {
        p1Char: d.p1Char, p2Char: d.p2Char, stage: d.stage
      });
    });

    menuBtn.on('pointerdown', () => this.scene.start('MainMenu'));

    this.input.keyboard.on('keydown-ENTER', () => {
      this.scene.start('Fight', {
        p1Char: d.p1Char, p2Char: d.p2Char, stage: d.stage
      });
    });
    this.input.keyboard.on('keydown-ESC', () => this.scene.start('MainMenu'));'''

NEW_REMATCH = '''    rematchBtn.on('pointerdown', () => {
      this.scene.start('Fight', {
        p1Char: d.p1Char, p2Char: d.p2Char, stage: d.stage, cpuMode: d.cpuMode || false
      });
    });

    menuBtn.on('pointerdown', () => this.scene.start('MainMenu'));

    this.input.keyboard.on('keydown-ENTER', () => {
      this.scene.start('Fight', {
        p1Char: d.p1Char, p2Char: d.p2Char, stage: d.stage, cpuMode: d.cpuMode || false
      });
    });
    this.input.keyboard.on('keydown-ESC', () => this.scene.start('MainMenu'));'''

if OLD_REMATCH in code:
    code = code.replace(OLD_REMATCH, NEW_REMATCH)
    print('PARCHE 14 OK: rematch conserva cpuMode')
else:
    print('PARCHE 14 FALLÓ')

# ==============================================================
# PARCHE 15: Pasar cpuMode desde Fight a Result
# ==============================================================

OLD_SCENE_RESULT = '''        this.scene.start('Result', {
          winner: matchWinner,
          winChar: winId,
          loseChar: loseId,
          p1Char: this.p1CharId,
          p2Char: this.p2CharId,
          stage: this.stageKey,
          p1Wins: this.p1Wins,
          p2Wins: this.p2Wins
        });'''

NEW_SCENE_RESULT = '''        this.scene.start('Result', {
          winner: matchWinner,
          winChar: winId,
          loseChar: loseId,
          p1Char: this.p1CharId,
          p2Char: this.p2CharId,
          stage: this.stageKey,
          p1Wins: this.p1Wins,
          p2Wins: this.p2Wins,
          cpuMode: this.cpuMode
        });'''

if OLD_SCENE_RESULT in code:
    code = code.replace(OLD_SCENE_RESULT, NEW_SCENE_RESULT)
    print('PARCHE 15 OK: cpuMode pasado a Result')
else:
    print('PARCHE 15 FALLÓ')

# Escribir archivo actualizado
with open(PATH, 'w', encoding='utf-8') as f:
    f.write(code)

print(f'\nArchivo actualizado: {len(code)} bytes (antes: {original_len})')
print('Diferencia:', len(code) - original_len, 'bytes añadidos')
