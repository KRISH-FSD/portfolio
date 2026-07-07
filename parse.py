import json
import re

with open('C:/Users/krish/.gemini/antigravity-ide/brain/e7a50502-824c-483b-9266-0c59e138005a/.system_generated/logs/transcript_full.jsonl', 'r', encoding='utf-8') as f:
    lines = f.readlines()

versions = []
for line in lines:
    if 'write_to_file' in line and 'AboutSection.tsx' in line:
        try:
            data = json.loads(line)
            for call in data.get('tool_calls', []):
                args = call['function']['arguments']
                if isinstance(args, str):
                    args = json.loads(args)
                if 'TargetFile' in args and 'AboutSection.tsx' in args['TargetFile']:
                    if 'CodeContent' in args:
                        versions.append(args['CodeContent'])
        except Exception as e:
            pass

for i, v in enumerate(versions):
    with open(f'C:/Users/krish/.gemini/antigravity-ide/brain/e7a50502-824c-483b-9266-0c59e138005a/scratch/about_v{i}.txt', 'w', encoding='utf-8') as f:
        f.write(v)

print(f'Saved {len(versions)} versions of AboutSection.tsx')
