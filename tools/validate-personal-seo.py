"""Validate V20.2 static SEO, content and route metadata without executing JS."""
from pathlib import Path
from lxml import html, etree
import json, re, urllib.parse
root=Path(__file__).resolve().parents[1]
cfg=json.loads((root/'tools/personal-seo.json').read_text()); base=cfg['base']; pages=cfg['pages']
projects=json.loads(re.search(r'const projectData\s*=\s*(\[.*?\]);',(root/'portfolio-data.js').read_text(),re.S).group(1))
expected=set()
def parse(p):return html.parse(str(p))
for key,entry in pages.items():
 for lang in ('en','ar'):
  path=('ar/' if lang=='ar' else '')+(entry['file'] or 'index.html');doc=parse(root/path)
  url=base+('ar/' if lang=='ar' else '')+entry['file'];expected.add(url)
  assert doc.xpath('/html/@lang')==[lang],path
  assert doc.xpath('/html/@dir')==['rtl' if lang=='ar' else 'ltr'],path
  assert doc.xpath('//title/text()')==[entry[lang]],path
  assert doc.xpath('//meta[@name="description"]/@content')==[entry['description'][lang]],path
  assert doc.xpath('//link[@rel="canonical"]/@href')==[url],path
  assert doc.xpath('//meta[@name="robots"]/@content')==['index,follow'],path
  assert {e.get('hreflang'):e.get('href') for e in doc.xpath('//link[@hreflang]')}=={'en':base+entry['file'],'ar':base+'ar/'+entry['file'],'x-default':base+entry['file']},path
  active=doc.xpath('//section[contains(concat(" ",normalize-space(@class)," ")," page ") and not(@hidden)]');assert len(active)==1,path
  schema=json.loads(doc.xpath('//script[@id="atn-person-schema"]/text()')[0])
  person=schema if key=='home' else schema['mainEntity'] if key=='profile' else schema['about']
  assert person['@id']==base+'#person' and person['name']==cfg['name'][lang] and person['sameAs']==cfg['sameAs'] and person['knowsAbout']==cfg['knowsAbout'][lang],path
  assert person['alternateName']==[cfg['name']['ar' if lang=='en' else 'en'],cfg['publicHandle']],path
  assert person['description']==cfg['personDescription'][lang],path
  assert person['image']==base+cfg['image'] and person['jobTitle']==cfg['jobTitle'][lang],path
  assert doc.xpath('//meta[@property="og:site_name"]/@content')==[cfg['siteName']],path
  assert not doc.xpath('//meta[@name="keywords"]'),path
  if key in ('home','profile'):
   visible=active[0].text_content()
   assert cfg['personDescription'][lang] in visible,path
   assert cfg['name']['ar' if lang=='en' else 'en'] in visible,path
  if key in ('home','profile'):assert cfg['name'][lang].lower() in active[0].text_content().lower(),path
  if key=='engineering':
   cards=active[0].xpath('.//*[@id="project-list"]/article');items=schema['mainEntity']['itemListElement']
   assert len(cards)==len(items)==len(projects)==14,path
   for i,(card,item) in enumerate(zip(cards,items),1):
    assert card.get('id')=='project-entry-'+str(i) and item['position']==i
    assert card.xpath('./h3/text()')==[item['item']['name']]
    assert item['item']['description'] in card.text_content()
    assert len(card.xpath('./p'))==3
  if key=='digital':assert len(schema['mainEntity']['itemListElement'])==2
  ids=doc.xpath('//*[@id]/@id');assert len(ids)==len(set(ids)),path
  for a in doc.xpath('//a/@href'):
   if a.startswith(('https:','http:','mailto:','tel:','#')):continue
   target=urllib.parse.urlparse(urllib.parse.urljoin(base,a)).path.removeprefix('/ATN-Portfolio/')
   if target.startswith('ar/') and (target.endswith('.html') or target.endswith('/')):assert (root/(target if target.endswith('.html') else target+'index.html')).exists(),(path,a)
  print('PASS',path)
actual=set(etree.parse(str(root/'sitemap.xml')).xpath('//s:loc/text()',namespaces={'s':'http://www.sitemaps.org/schemas/sitemap/0.9'}));assert actual==expected
for p in [*root.glob('*.html'),*(root/'ar').glob('*.html')]:
 if p.name.startswith('google'):continue
 doc=parse(p);assert len(doc.xpath('//section[contains(concat(" ",normalize-space(@class)," ")," page ") and not(@hidden)]'))==1,p
 ids=doc.xpath('//*[@id]/@id');assert len(ids)==len(set(ids)),p
 nodes=doc.xpath('//script[@id="atn-person-schema"]/text()');assert len(nodes)==1,p
 schema=json.loads(nodes[0]);person=schema if schema['@type']=='Person' else schema['mainEntity'] if schema['@type']=='ProfilePage' else schema['about']
 lang=doc.xpath('/html/@lang')[0]
 assert person['@id']==base+'#person',p
 assert person['alternateName']==[cfg['name']['ar' if lang=='en' else 'en'],cfg['publicHandle']],p
 assert person['description']==cfg['personDescription'][lang],p
 assert doc.xpath('//meta[@property="og:site_name"]/@content')==[cfg['siteName']],p
 assert 'personal-seo.js?v=20.2.0' in doc.xpath('//script/@src'),p
runtime=(root/'personal-seo.js').read_text();assert json.loads(runtime.split('const config=',1)[1].split(';\n',1)[0])==cfg
assert (root/'googlebc12f188ac3361ee.html').read_text()=='google-site-verification: googlebc12f188ac3361ee.html'
print('PASS sitemap, canonical routes, identity, all project records, legacy aliases and verification file')
