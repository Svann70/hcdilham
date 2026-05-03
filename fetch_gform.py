import urllib.request
import re
import json

url = "https://docs.google.com/forms/d/e/1FAIpQLSeWAQC5mb-yqO1Kjpey7XtXrjMv9Sahuir8K9cFA3msMFFw0Q/viewform"
req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
try:
    with urllib.request.urlopen(req) as response:
        html = response.read().decode('utf-8')
        match = re.search(r'var FB_PUBLIC_LOAD_DATA_ = (\[.*?\]);\n', html)
        if match:
            data = json.loads(match.group(1))
            questions = data[1][1]
            for q in questions:
                title = q[1]
                q_type = q[3] # 0: short text, 1: paragraph, 2: multiple choice, 3: dropdown, 4: checkboxes, 5: linear scale
                print(f"Question: {title} (Type: {q_type})")
                if len(q) > 4 and q[4]:
                    options = q[4][0][1]
                    if options:
                        for opt in options:
                            print(f" - {opt[0]}")
                print("---")
        else:
            print("Could not find FB_PUBLIC_LOAD_DATA_")
except Exception as e:
    print(f"Error: {e}")
