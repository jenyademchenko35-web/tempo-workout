from pathlib import Path
from urllib.parse import urlparse
import base64, hashlib, html, json, re, sys
import xml.etree.ElementTree as ET
base=Path(__file__).resolve().parent
src=base/'src'
fonts=base/'fonts'
def read(file):
    return (src/file).read_text(encoding="utf-8").strip()
def uri(path,mime):
    return 'data:'+mime+';base64,'+base64.b64encode(path.read_bytes()).decode('ascii')
def render():
    page=read('index.html')
    defs='\n'.join([f"""@font-face{{font-family:Onest;src:url({uri(fonts/('onest-'+subset+'-wght-normal.woff2'), 'font/woff2')}) format('woff2');font-style:normal;font-weight:100 900;font-display:swap;unicode-range:{cover}}}""" for (subset,cover) in [('cyrillic','U+0400-045F,U+0490-0491,U+2116'),('latin-ext','U+0100-0130,U+0132-024F,U+1E00-1EFF'),('latin','U+0000-00FF,U+0131,U+0300-036F,U+2000-206F,U+2190-2199,U+2212')]])
    page=page.replace('{{fonts}}',defs).replace('{{license}}','<!--\n'+(fonts/'OFL.txt').read_text()+'\n-->').replace('{{favicon}}',uri(src/'favicon.svg','image/svg+xml'))
    page=page.replace('{{wordmarks}}',read('brand.svg')+'\n'+read('brand-latin.svg'))
    page=page.replace('{{language-dialog}}',read('language.html'))
    for tag in ('theme-boot.js','basic.html','challenge.html','progress.html','plan.html','hero.html','workout.html','planner-dialogs.html','sets.html','recap.html','kit.html','training.html','account.html'):
        page=page.replace('{{'+tag+'}}',read(tag))
    page=page.replace('{{disk-logo}}',uri(src/'art/yandex-disk.svg','image/svg+xml'))
    page=page.replace('{{trophy.svg}}',read('art/trophy.svg'))
    page=page.replace('{{channel-url}}',CHANNEL_URL).replace('{{channel-handle}}','@'+CHANNEL_HANDLE)
    styles='\n'.join(read(f) for f in ('base.css','home.css','planner.css','progress.css','profile.css','workout.css','mobile.css','locales.css','theme.css','challenge.css','sets.css','recap.css','kit.css','training.css','account.css'))
    scripts='\n'.join(read(f) for f in ('i18n.js','model.js','routines.js','trends.js','sync-model.js','yandex.js','sync-service.js','core.js','planner.js','progress.js','profile.js','workout.js','language.js','theme.js','challenge.js','sets.js','recap.js','kit.js','training.js','poster.js','account.js','app.js'))
    page=page.replace('{{styles}}',styles).replace('{{scripts}}',scripts)
    runner=read('runner.svg')
    deps=re.search(r'<defs>(.*?)</defs>',runner,re.S).group(1)
    runner=re.sub(r'<defs>.*?</defs>','',runner,flags=re.S)
    spot=runner.rindex('    </g>\n  </g>\n</svg>')
    runner=(runner[:spot]+read('art/gear.svg')+'\n'+runner[spot:]).replace('#c1fa58','var(--tone,#c1fa58)').replace('#bdfa56','var(--tone,#bdfa56)')
    face=runner[runner.index('<g class="face"'):runner.rindex('  </g>\n</svg>')]
    head='<svg class="head-art" viewBox="162 -8 223 218" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="#101110" stroke-linejoin="round" stroke-linecap="round" stroke-width="3.3" aria-hidden="true">'+face+'</svg>'
    defs=read('icons.svg').replace('</defs>',deps+read('more-icons.svg')+read('art/awards.svg')+'</defs>')
    for item in (defs,runner,head):ET.fromstring(item)
    page=page.replace('{{symbols}}',defs)
    cards=read('exercise.html').replace('{{id}}','@@').replace('{{label}}','').replace('{{art}}','')
    fragments={'runner-template':runner,'face-template':head,'card-template':cards}
    for art in ['push','abs','squat','plank','lunge','pull','jack','bridge','bench','overhead','deadlift','curl','dumbbell','stopwatch']:
        if art in ('push','abs'):drawing=read(art+'.svg')
        else:drawing='<svg class="exercise-art '+art+'" viewBox="0 0 196 104" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" fill="none" stroke="#181a18" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.65">'+read('art/'+art+'.svg')+'</svg>'
        ET.fromstring(drawing)
        fragments['art-'+art]=drawing
    page=page.replace('{{templates}}','\n'.join('<template id="'+key+'">'+data+'</template>' for key,data in fragments.items()))
    page=re.sub(r'{{icon:([\w-]+)}}',r'<svg class="icon" aria-hidden="true" focusable="false"><use href="#i-\1"/></svg>',page)
    assert not re.search(r'{{[a-z][a-z.-]+}}',page)
    return '\n'.join(line.rstrip() for line in page.splitlines())+'\n'

ROOT='https://jenyademchenko35-web.github.io/tempo-workout/'
CHANNEL_HANDLE='tempo_workout_app'
CHANNEL_URL='https://t.me/'+CHANNEL_HANDLE
REGIONS={'ru':'ru_RU','en':'en_US','de':'de_DE','es':'es_ES','fr':'fr_FR','pl':'pl_PL','pt':'pt_BR'}
PWA=base/'pwa'
TARGET=base/'docs'

def read_strings():
    all_text={}
    for code in REGIONS:
        strings={}
        for line in read('locales/'+code+'.lang').splitlines():
            if not line or line.startswith('#'):
                continue
            key, value=line.split('=',1)
            assert key not in strings and value.strip(), (code,key)
            strings[key]=value
        strings.update({'wd'+str(i):text for i,text in enumerate(strings['weekShort'].split(','))})
        all_text[code]=strings
    for code,strings in all_text.items():
        assert set(strings)==set(all_text['ru']),code
        for key,value in strings.items():
            tokens=lambda s:sorted(re.findall(r'{\w+}',s))
            assert tokens(value)==tokens(all_text['ru'][key]),(code,key)
            if '~' in value:
                assert len(value.split('~'))==(3 if code in ('pl','ru') else 2),(key,code)
    return all_text

def compact(data):
    return json.dumps(data,ensure_ascii=False,separators=(',',':')).replace('<','\\u003c')

def fill_page(page,code,strings,entry=None):
    script='cyrl' if code=='ru' else 'latn'
    attrs='' if entry is None else ' data-entry="'+entry+'" data-base="'+('../' if entry else './')+'"'
    page=page.replace('<html lang="ru">','<html lang="'+code+'" data-script="'+script+'"'+attrs+'>')
    page=page.replace('id="lang-code">RU<','id="lang-code">'+code.upper()+'<')
    def attr(m):
        kind,key=m.groups()
        value=html.escape(strings[key])
        extra='' if kind=='content' else f' data-msg-{kind}="{key}"'
        return f'{kind}="{value}"'+extra
    page=re.sub(r'(title|placeholder|aria-label|content)="\[\[(\w+)\]\]"',attr,page)
    page=page.replace('[[seoTitle]]',html.escape(strings['seoTitle']))
    def msg(m):
        key=m.group(1)
        return '<!--loc:'+key+'-->'+html.escape(strings[key],quote=False)
    return re.sub(r'\[\[([a-zA-Z]\w*)\]\]',msg,page)

def save(relative,data):
    target=TARGET/relative
    target.parent.mkdir(parents=True,exist_ok=True)
    target.write_bytes(data if isinstance(data,bytes) else data.encode('utf-8'))

def build_site(template,translations):
    cache_files=[]
    head=(PWA/'head.html').read_text(encoding='utf-8')
    manifest=json.loads((PWA/'manifest.webmanifest').read_text(encoding='utf-8'))
    script=re.search(r'<script>(.*?)</script>',template,re.S).group(1).strip()
    register=(PWA/'register.js').read_text(encoding='utf-8')
    script=script.rsplit('})();',1)[0]+register+'})();\n'
    style=re.search(r'<style>(.*?)</style>',template,re.S).group(1).strip()+'\n'
    for asset,source in [('app.css',style),('app.js',script)]:
        save(asset,source)
        cache_files.append(asset+'?v='+hashlib.sha256(source.encode()).hexdigest()[:12])
    site=re.sub(r'<script>.*?</script>',lambda _: '<script src="__BASE__'+cache_files[1]+'"></script>',template,flags=re.S)
    site=re.sub(r'<style>.*?</style>',lambda _: '<link rel="stylesheet" href="__BASE__'+cache_files[0]+'">',site,flags=re.S)
    save('.nojekyll','')
    save('auth/index.html',read('auth.html')+'\n')
    save('auth/return.js',read('auth-return.js')+'\n')
    save('privacy/index.html',(PWA/'privacy.html').read_text(encoding='utf-8'))
    for img in ['apple-touch-icon.png','tempo-192.png','tempo-512.png','tempo-maskable.png']:
        rel='icons/'+img
        save(rel,(PWA/rel).read_bytes())
        cache_files.append(rel)
    routes={'x-default':ROOT,**{code:ROOT+code+'/' for code in REGIONS}}
    alternates='\n'.join(f'<link rel="alternate" hreflang="{code}" href="{url}">' for code,url in routes.items())
    sitemap=['<?xml version="1.0" encoding="UTF-8"?>','<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">']
    for entry,url in routes.items():
        code='ru' if entry=='x-default' else entry
        folder='' if entry=='x-default' else code+'/'
        relative='../' if folder else './'
        values=translations[code]
        sitemap.append(f'  <url><loc>{url}</loc></url>')
        schema=compact({'@context':'https://schema.org','@type':'WebApplication','name':values['brand'],
                        'applicationCategory':'HealthApplication','operatingSystem':'Web',
                        'url':url,'description':values['seoDescription'],'inLanguage':code,
                        'availableLanguage':list(REGIONS),'isAccessibleForFree':True,
                        'offers':{'@type':'Offer','price':'0','priceCurrency':'USD'},
                        'image':ROOT+'cards/'+code+'.png',
                        'sameAs':['https://github.com/jenyademchenko35-web/tempo-workout',CHANNEL_URL]})
        meta=head.format(brand=html.escape(values['brand']),canonical=url,relative=relative,
                         alternates=alternates,region=REGIONS[code],image=ROOT+'cards/'+code+'.png',
                         schema=schema,**{k:html.escape(values[k]) for k in ('seoTitle','seoDescription','promoTitle')})
        markup=fill_page(site,code,values,code if folder else '').replace('__BASE__',relative)
        save(folder+'index.html',markup.replace('</head>',meta+'</head>'))
        settings={**manifest,'name':values['appName'],'short_name':values['brand'],'lang':code,
                  'description':values['seoDescription'],'start_url':'./','id':urlparse(ROOT).path,'scope':relative,
                  'icons':[{**it,'src':relative+it['src']} for it in manifest['icons']]}
        screens=[]
        for shape,size in [('narrow','780x1688'),('wide','1376x860')]:
            asset='screens/'+code+'-'+shape+'.png'
            if (PWA/asset).is_file():
                save(asset,(PWA/asset).read_bytes())
                screens.append({'src':relative+asset,'sizes':size,'type':'image/png','form_factor':shape,'label':values['appName']})
        if screens:
            settings['screenshots']=screens
        save(folder+'manifest.webmanifest',json.dumps(settings,ensure_ascii=False,indent=2)+'\n')
        cache_files.extend([folder+'index.html',folder+'manifest.webmanifest'])
        if (PWA/'cards'/f'{code}.png').is_file():
            save('cards/'+code+'.png',(PWA/'cards'/f'{code}.png').read_bytes())
    # This share URL opens the same local tracker, with the challenge preview on top.
    launch={**translations['ru']}
    launch.update(seoTitle=launch['inviteIntro'],seoDescription=launch['challengeRule']+' '+launch['neonGift']+'.',promoTitle=launch['inviteIntro'])
    launch_url=ROOT+'3/'
    preview='cards/challenge.png'
    if (PWA/preview).is_file():
        save(preview,(PWA/preview).read_bytes())
    meta=head.format(brand=launch['brand'],canonical=launch_url,relative='../',alternates='',region=REGIONS['ru'],
                     image=ROOT+preview,schema=compact({'@context':'https://schema.org','@type':'WebPage',
                     'url':launch_url,'name':launch['seoTitle'],'description':launch['seoDescription'],'inLanguage':'ru'}),
                     **{k:html.escape(launch[k]) for k in ('seoTitle','seoDescription','promoTitle')})
    meta=meta.replace('href="./manifest.webmanifest"','href="../ru/manifest.webmanifest"')
    start=fill_page(site,'ru',launch,'ru').replace('__BASE__','../').replace('data-entry="ru"','data-challenge data-entry="ru"')
    save('3/index.html',start.replace('</head>',meta+'</head>'))
    cache_files.append('3/index.html')
    sitemap.append(f'  <url><loc>{launch_url}</loc></url>')
    # Older offline caches know the normal language routes but cannot import
    # routines. A dedicated entry loads the new importer on the first visit.
    # Only the public shell is cached. Workout data stays in the URL fragment.
    shared={**translations['ru'],'seoTitle':'План тренировки в «Темпе»',
            'seoDescription':'Открой упражнения, проверь подходы и выбери, в какие дни сохранить план.'}
    meta=head.format(brand=shared['brand'],canonical=ROOT+'plan/',relative='../',alternates='',region=REGIONS['ru'],
                     image=ROOT+'cards/ru.png',schema=compact({'@context':'https://schema.org','@type':'WebPage',
                     'url':ROOT+'plan/','name':shared['seoTitle'],'inLanguage':'ru'}),
                     **{k:html.escape(shared[k]) for k in ('seoTitle','seoDescription','promoTitle')})
    meta=meta.replace('href="./manifest.webmanifest"','href="../ru/manifest.webmanifest"')
    start=fill_page(site,'ru',shared,'ru').replace('__BASE__','../').replace('data-entry="ru"','data-plan-share data-entry="ru"')
    save('plan/index.html',start.replace('</head>','<meta name="robots" content="noindex">'+meta+'</head>'))
    cache_files.append('plan/index.html')
    save('sitemap.xml','\n'.join(sitemap+['</urlset>','']))
    sw=(PWA/'sw.js').read_text(encoding='utf-8').replace('__PUBLIC_RESOURCES__',compact(cache_files))
    version=hashlib.sha256(sw.encode())
    for resource in cache_files:
        version.update((TARGET/resource.split('?')[0]).read_bytes())
    save('sw.js',sw.replace('BUILD_VERSION',version.hexdigest()[:16]))
    print('Built',len(routes)+2,'web routes and',len(cache_files),'offline resources')

if __name__=='__main__':
    strings=read_strings()
    source=render().replace('__TEMPO_TRANSLATIONS__',compact(strings))
    build_site(source,strings)
    if '--standalone' in sys.argv:
        (base/'tracker.html').write_text(fill_page(source,'ru',strings['ru']),encoding='utf-8')
        print('Built standalone tracker.html')
