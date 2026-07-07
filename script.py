import os, json, re
os.makedirs('scratch', exist_ok=True)
found = None
with open('C:/Users/krish/.gemini/antigravity-ide/brain/e7a50502-824c-483b-9266-0c59e138005a/.system_generated/logs/transcript_full.jsonl', 'r', encoding='utf-8') as f:
    for line in f:
        if 'Giant ghosted' in line and 'AboutSection.tsx' in line:
            found = line
            break
if found:
    data = json.loads(found)
    text = json.dumps(data)
    m = re.search(r'\"CodeContent\":\"(.*?)\"', text)
    if m:
        content = m.group(1).encode('utf-8').decode('unicode_escape')
        content = content.replace('\\n', '\n').replace('\\\"', '\"').replace('\\t', '\t').replace('\\\\', '\\')
        with open('scratch/target_version.tsx', 'w', encoding='utf-8') as out:
            out.write(content)
        print('Wrote target_version.tsx')
