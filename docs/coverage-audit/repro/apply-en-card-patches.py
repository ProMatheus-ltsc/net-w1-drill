import json, glob, re

ROOT = '/Users/liyunfei/IdeaProjects/net-w1-drill'
en = json.load(open(f'{ROOT}/docs/coverage-audit/textbook/audit-english.json'))
patches = en['cardPatches']
by_node = {p['nodeId']: p for p in patches}
applied = []
skipped = []

for fp in sorted(glob.glob(f'{ROOT}/src/data/english-bank/nodes/n*.json')):
    nodes = json.load(open(fp))
    changed = False
    for node in nodes:
        p = by_node.get(node['id'])
        if not p:
            continue
        html = p['insertBeforeNextStepHtml'].strip()
        if html[:30] in node['content']:
            continue  # already applied
        # Check HTML tag whitelist: only p, b, ul, li, div allowed (strong/em too if present, check)
        tags = set(re.findall(r'</?([a-zA-Z0-9]+)', html))
        bad_tags = tags - {'p','b','ul','li','div','br','strong'}
        if bad_tags or 'http' in html or '<script' in html.lower():
            skipped.append((node['id'], f'unsafe tags/content: {bad_tags}'))
            continue
        content = node['content']
        idx = content.rfind('<h3>下一步</h3>')
        if idx < 0:
            # fallback: before last 下一步 text
            idx = content.rfind('下一步')
            idx = content.rfind('<', 0, idx) if idx > 0 else -1
        if idx < 0:
            skipped.append((node['id'], 'no 下一步 anchor'))
            continue
        new_content = content[:idx] + html + '\n' + content[idx:]
        cn = len(re.findall(r'[\u4e00-\u9fff]', new_content))
        if cn < 100 or cn > 650:
            skipped.append((node['id'], f'chinese count {cn} out of 100-650'))
            continue
        node['content'] = new_content
        changed = True
        applied.append((node['id'], cn))
    if changed:
        with open(fp, 'w') as f:
            json.dump(nodes, f, ensure_ascii=False, indent=2)
            f.write('\n')

print('applied', len(applied), applied)
print('skipped', skipped)
