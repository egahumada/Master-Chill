PATH = r'C:\Users\aa89943\.gemini\antigravity\scratch\Master-Chill\js\masterchill.js'

with open(PATH, 'r', encoding='utf-8') as f:
    code = f.read()

opens = code.count('{')
closes = code.count('}')
print('Llaves abiertas:', opens, 'cerradas:', closes, 'balance:', opens - closes)
print('Largo total:', len(code), 'chars')

checks = [
    'class FightScene',
    'updateCPU',
    'showComboHit',
    'simulateCPUKey',
    'cpuMode',
    'p1GhostBar',
    'p1GhostHealth',
    'combo',
    '1 JUGADOR vs CPU',
    'CHEF_COMMENT_LINES',
    'AudioManager',
]
for c in checks:
    idx = code.find(c)
    if idx >= 0:
        lineno = code[:idx].count('\n') + 1
        print('  OK', c, '(linea ~' + str(lineno) + ')')
    else:
        print('  FALTA:', c)
