"""Check readable language routes, labels, structured data and cached resources."""
from pathlib import Path
import json
import re
import sys
import xml.etree.ElementTree as ET
from html.parser import HTMLParser
sys.path.insert(0,str(Path(__file__).resolve().parents[1]))
import build

class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.tags={}
    def handle_starttag(self,tag,attrs):
        self.tags.setdefault(tag,[]).append(dict(attrs))

catalogs=build.read_strings()
langs=set(catalogs)
assert len(langs)==7
root=build.TARGET
urls=set()
for entry in ['',*catalogs]:
    code=entry or 'ru'
    folder=root/entry
    raw=(folder/'index.html').read_text(encoding='utf8')
    page=Page()
    page.feed(raw)
    attrs=[item for elements in page.tags.values() for item in elements]
    ids=[item['id'] for item in attrs if 'id' in item]
    assert len(ids)==len(set(ids)), (code,sorted({v for v in ids if ids.count(v)>1}))
    assert not [(k,v) for item in attrs for k,v in item.items() if v and '<!--loc:' in v]
    for item in attrs:
        if item.get('aria-labelledby'):
            assert set(item['aria-labelledby'].split()).issubset(ids), (code,item)
    assert page.tags['html'][0]['lang']==code
    assert not re.search(r'\[\[\w+\]\]|{{[\w.:-]+}}', raw)
    links=page.tags['link']
    alternates={item['hreflang']:item['href'] for item in links if item['rel']=='alternate'}
    assert set(alternates)==langs|{'x-default'}
    canonical=next(item['href'] for item in links if item['rel']=='canonical')
    assert canonical==alternates[entry or 'x-default']
    urls.add(canonical)
    graph=json.loads(re.search(r'<script type="application/ld\+json">(.*?)</script>',raw).group(1))
    assert graph['inLanguage']==code and graph['url']==canonical
    channel='https://t.me/tempo_workout_app'
    assert channel in graph['sameAs']
    channel_links=[a for a in page.tags['a'] if a.get('href')==channel]
    assert {a['id'] for a in channel_links}=={'day-telegram','settings-telegram','challenge-telegram'}
    assert all(a['target']=='_blank' and 'noreferrer' in a['rel'] for a in channel_links)
    assert (root/'cards'/(code+'.png')).stat().st_size>10000
    manifest=json.loads((folder/'manifest.webmanifest').read_text(encoding='utf8'))
    assert manifest['lang']==code and (folder/manifest['scope']).resolve()==root.resolve()
    for icon in manifest['icons']: assert (folder/icon['src']).is_file()
    assert {s['form_factor'] for s in manifest['screenshots']}=={'wide','narrow'}
    for shot in manifest['screenshots']:
        data=(folder/shot['src']).read_bytes()
        assert data[:8]==b'\x89PNG\r\n\x1a\n'
        assert shot['sizes']==f"{int.from_bytes(data[16:20],'big')}x{int.from_bytes(data[20:24],'big')}"
    assert all((folder/s['src'].split('?')[0]).is_file() for s in page.tags['script'] if 'src' in s)
    assert not any('http' in s['src'] for s in page.tags['script'] if 'src' in s)
    assert catalogs[code]['logRound'] in raw
assert 'data-challenge' in (root/'3/index.html').read_text(encoding='utf8')
share=Page()
share.feed((root/'plan/index.html').read_text(encoding='utf8'))
assert 'data-plan-share' in share.tags['html'][0] and share.tags['html'][0]['data-base']=='../'
assert any(m.get('name')=='robots' and m['content']=='noindex' for m in share.tags['meta'])
assert all((root/'plan'/s['src'].split('?')[0]).is_file() for s in share.tags['script'] if 'src' in s)
assert (root/'cards/challenge.png').is_file()
urls.add(build.ROOT+'3/')
xml=ET.parse(root/'sitemap.xml')
assert {item.text for item in xml.findall('.//{*}loc')}==urls
files=json.loads(re.search(r'const resourceNames=(\[.*?\]);',(root/'sw.js').read_text()).group(1))
assert all((root/name.split('?')[0]).is_file() for name in files)
assert all(f'{code}/index.html' in files for code in langs)
assert 'plan/index.html' in files and not any('#plan=' in n for n in files)
print('Verified',len(langs),'locales,',len(urls),'public URLs, and',len(files),'offline files.')
