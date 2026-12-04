with open(r'C:\Users\aa89943\.gemini\antigravity\scratch\Master-Chill\js\masterchill.js', 'r', encoding='utf-8') as f:
    code = f.read()

start = code.find('COMBATE VS (LOCAL 2P)')
# Find the action handler block
sub = code[start:start+1500]
print(repr(sub))
