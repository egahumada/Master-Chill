#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Parche 2: botón CPU en menú principal"""

PATH = r'C:\Users\aa89943\.gemini\antigravity\scratch\Master-Chill\js\masterchill.js'

with open(PATH, 'r', encoding='utf-8') as f:
    code = f.read()

# Replace options array to add CPU mode + fix spacing
OLD = """      { text: '⚔️  COMBATE VS (LOCAL 2P)', scene: 'CharSelect' },
      { text: '📖  CÓMO JUGAR / CONTROLES', action: 'controls' },
      { text: '🏆  CRÉDITOS Y PARODIA', action: 'credits' }
    ];

    const startY = 240;
    options.forEach((opt, idx) => {
      const y = startY + idx * 80;"""

NEW = """      { text: '⚔️  COMBATE VS (LOCAL 2P)', scene: 'CharSelect' },
      { text: '🤖  1 JUGADOR vs CPU', scene: 'CharSelect', cpuMode: true },
      { text: '📖  CÓMO JUGAR / CONTROLES', action: 'controls' },
      { text: '🏆  CRÉDITOS Y PARODIA', action: 'credits' }
    ];

    const startY = 195;
    options.forEach((opt, idx) => {
      const y = startY + idx * 72;"""

if OLD in code:
    code = code.replace(OLD, NEW)
    print('OK: opciones del menú actualizadas con CPU mode')
else:
    print('FALLÓ: bloque no encontrado')
    print('Repr de búsqueda inicial:')
    idx = code.find("COMBATE VS (LOCAL 2P)")
    print(repr(code[idx-10:idx+200]))

# Fix pointer handler to pass cpuMode when starting CharSelect
OLD2 = """      btn.on('pointerdown', () => {
        if (opt.scene) this.scene.start(opt.scene);
        else if (opt.action === 'controls') this.showControlsModal();
        else if (opt.action === 'credits') this.showCreditsModal();
      });"""

NEW2 = """      btn.on('pointerdown', () => {
        if (opt.scene) this.scene.start(opt.scene, { cpuMode: opt.cpuMode || false });
        else if (opt.action === 'controls') this.showControlsModal();
        else if (opt.action === 'credits') this.showCreditsModal();
      });"""

if OLD2 in code:
    code = code.replace(OLD2, NEW2)
    print('OK: handler del menú pasa cpuMode')
else:
    print('FALLÓ handler')

with open(PATH, 'w', encoding='utf-8') as f:
    f.write(code)
print('Archivo guardado.')
