import re, os
with open('../frontend/script.js', 'r', encoding='utf-8') as f: content = f.read()
match = re.search(r'let products = \[(.*?)\];', content, re.DOTALL)
products_str = match.group(1)
missing = []
for line in products_str.split('\n'):
    line = line.strip()
    if line.startswith('{'):
        name_match = re.search(r'name:\s*"([^"]+)"', line)
        if name_match:
            name = name_match.group(1)
            slug = name.lower().replace(' ', '-').replace('/', '-').replace('"', '').replace("'", '')
            filename = f'../pictures/{slug}.jpg'
            if not os.path.exists(filename) or os.path.getsize(filename) == 0:
                missing.append(name)
print('Missing:', missing)
