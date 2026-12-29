"""Dependency-free static checks for the portfolio."""
from html.parser import HTMLParser
from pathlib import Path
from collections import Counter
import json
import re
import subprocess

ROOT = Path(__file__).resolve().parents[1]

class Document(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids = []
        self.references = []
        self.scripts = []

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if 'id' in attrs:
            self.ids.append(attrs['id'])
        for key in ('src', 'href', 'data-cert-open'):
            if attrs.get(key):
                self.references.append(attrs[key])
        if tag == 'script' and attrs.get('src'):
            self.scripts.append(attrs['src'].split('?')[0])

doc = Document()
doc.feed((ROOT / 'index.html').read_text(encoding='utf-8'))
assert not [key for key, count in Counter(doc.ids).items() if count > 1], 'Duplicate DOM IDs'
for reference in doc.references:
    if reference.startswith('#'):
        assert reference[1:] in doc.ids, reference
    elif not reference.startswith(('https:', 'http:', 'mailto:', 'tel:', 'data:')):
        target = ROOT / reference.split('#')[0].split('?')[0]
        assert target.is_file() or (target.is_dir() and (target / 'index.html').is_file()), reference
for stylesheet in ROOT.glob('*.css'):
    for reference in re.findall(r'url\(["\']?([^)"\']+)', stylesheet.read_text(encoding='utf-8')):
        if not reference.startswith(('data:', 'https:', 'http:', '#')):
            assert (ROOT / reference).is_file(), reference
for script in doc.scripts:
    subprocess.run(['node', '--check', str(ROOT / script)], check=True)
assert doc.scripts.index('i18n.js') < doc.scripts.index('app.js')
assert doc.scripts.index('portfolio-data.js') < doc.scripts.index('app.js')
assert doc.scripts.index('app.js') < doc.scripts.index('smart-home.js')
assert not (ROOT / 'v6.js').exists()
data = (ROOT / 'portfolio-data.js').read_text(encoding='utf-8')
projects = json.loads(re.search(r'const projectData = (.*?);\n', data, re.S).group(1))
assert len(projects) == 14
assert Counter(row['region'] for row in projects) == {'sa': 10, 'eg': 4}
dictionary = (ROOT / 'i18n.js').read_text(encoding='utf-8')
for project in projects:
    assert set(project) == {'region', 'sector', 'title', 'description'}
    for key in ('title', 'description', 'sector'):
        assert json.dumps(project[key], ensure_ascii=False) + ':' in dictionary, project[key]
print('PASS: local assets, anchors and IDs, script syntax/order, project data and translations')
