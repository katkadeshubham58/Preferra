import re
import time
import requests
import os
from duckduckgo_search import DDGS

# Create pictures directory if it doesn't exist
os.makedirs('../pictures', exist_ok=True)

with open('../frontend/script.js', 'r', encoding='utf-8') as f:
    content = f.read()

# Extract products array
match = re.search(r'let products = \[(.*?)\];', content, re.DOTALL)
if not match:
    print("Could not find products array")
    exit(1)

products_str = match.group(1)
# Extract id and name
products = []
for line in products_str.split('\n'):
    line = line.strip()
    if line.startswith('{'):
        id_match = re.search(r'id:\s*(\d+)', line)
        name_match = re.search(r'name:\s*"([^"]+)"', line)
        if id_match and name_match:
            products.append({
                'id': int(id_match.group(1)),
                'name': name_match.group(1)
            })

print(f"Found {len(products)} products.")

import urllib.request
import urllib.parse
import json

def download_image(name, filename):
    try:
        query = urllib.parse.quote_plus(name + " product photo")
        url = f"https://www.bing.com/images/search?q={query}"
        req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'})
        html = urllib.request.urlopen(req, timeout=5).read().decode('utf-8', errors='ignore')
        
        # Extract murls using regex
        matches = re.findall(r'murl&quot;:&quot;(.*?)&quot;', html)
        for img_url in matches[:5]: # try up to 5 results
            try:
                img_req = urllib.request.Request(img_url, headers={'User-Agent': 'Mozilla/5.0'})
                img_data = urllib.request.urlopen(img_req, timeout=5).read()
                with open(f"../pictures/{filename}", "wb") as f:
                    f.write(img_data)
                return True
            except Exception as e:
                # Silently continue to next match
                continue
    except Exception as e:
        print(f"Search error for {name}: {e}")
    return False

success_count = 0
for p in products:
    slug = p['name'].lower().replace(' ', '-').replace('/', '-').replace('"', '').replace("'", '').replace('\\', '')
    filename = f"{slug}.jpg"
    filepath = f"../pictures/{filename}"
    if os.path.exists(filepath) and os.path.getsize(filepath) > 0:
        print(f"Skipping {p['name']}, already exists.")
        success_count += 1
        continue
    
    print(f"Downloading image for {p['name']}...")
    success = download_image(p['name'].replace('\\', ''), filename)
    if success:
        print(f"Success!")
        success_count += 1
    else:
        print(f"Failed to find/download image.")
    time.sleep(0.5)

print(f"Finished downloading {success_count}/{len(products)} images.")
