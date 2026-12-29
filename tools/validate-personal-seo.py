from pathlib import Path
from lxml import html,etree
import json,urllib.parse,re
out=Path(__file__).resolve().parents[1]
config=json.loads((out/'tools/personal-seo.json').read_text());site=config['base']; pages=config['pages']; expected=set()
ids=lambda t: sorted(t.xpath('//*[@id]/@id'))
src=html.parse(str(out/'index.html')); orig_ids=[i for i in ids(src) if i!='atn-person-schema']
for key,p in pages.items():
 f=p['file'] or 'index.html'
 for lang in ['en','ar']:
  rel=('ar/' if lang=='ar' else '')+f; t=html.parse(str(out/rel))
  url=site+('ar/' if lang=='ar' else '')+p['file'];expected.add(url)
  assert t.xpath('/html/@lang')==[lang],rel
  assert t.xpath('/html/@dir')==['rtl' if lang=='ar' else 'ltr'],rel
  assert t.xpath('//title/text()')==[p[lang]],rel
  assert t.xpath('//meta[@name="description"]/@content')==[p['description'][lang]],rel
  assert t.xpath('//link[@rel="canonical"]/@href')==[url],rel
  assert t.xpath('//meta[@name="robots"]/@content')==['index,follow'],rel
  assert {e.get('hreflang'):e.get('href') for e in t.xpath('//link[@hreflang]')}=={'en':site+p['file'],'ar':site+'ar/'+p['file'],'x-default':site+p['file']},rel
  visible=t.xpath('//section[contains(concat(" ",normalize-space(@class)," ")," page ") and not(@hidden)]')
  assert len(visible)==1,rel
  schema=t.xpath('//script[@type="application/ld+json"]/text()')
  if key in ('home','profile'):
   node=json.loads(schema[0]);person=node.get('mainEntity',node)
   assert person['name']==config['name'][lang]
   assert person['@id']==site+'#person'
   assert person['sameAs']==config['sameAs']
   if lang=='ar':assert 'علي طارق نصر' in visible[0].text_content()
  else:assert not schema
  assert [i for i in ids(t) if i!='atn-person-schema']==orig_ids,rel
  # Relative HTML navigation must resolve to an actual candidate page or existing root asset.
  b=site+('ar/' if lang=='ar' else '')
  if lang=='ar':b=urllib.parse.urljoin(url,t.xpath('//base/@href')[0])
  for a in t.xpath('//a[@href]'):
   h=a.get('href')
   if h.startswith(('https:','mailto:','tel:','#','http:')):continue
   resolved=urllib.parse.urljoin(b,h)
   path=urllib.parse.urlparse(resolved).path.removeprefix('/ATN-Portfolio/')
   if path.startswith('ar/') and (path.endswith('.html') or path.endswith('/')):
    assert (out/(path if path.endswith('.html') else path+'index.html')).exists(),(rel,h,path)
  print('PASS',rel)
ns={'s':'http://www.sitemaps.org/schemas/sitemap/0.9'}
actual=set(etree.parse(str(out/'sitemap.xml')).xpath('//s:loc/text()',namespaces=ns))
assert actual==expected
for file in out.glob('*.html'):
 t=html.parse(str(out/file.name));assert len(t.xpath('//section[contains(concat(" ",normalize-space(@class)," ")," page ") and not(@hidden)]'))==1
 assert [i for i in ids(t) if i!='atn-person-schema']==orig_ids,file.name
runtime=(out/'personal-seo.js').read_text()
assert json.loads(runtime.split('const config=',1)[1].split(';',1)[0])==config
print('PASS sitemap, all legacy aliases, DOM IDs, runtime metadata and locale routes')
