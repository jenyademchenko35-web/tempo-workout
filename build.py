from pathlib import Path
import base64, hashlib, re, sys, shutil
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
    defs='\n'.join([f"""@font-face{{font-family:Onest;src:url({uri(fonts/('onest-'+subset+'-wght-normal.woff2'), 'font/woff2')}) format('woff2');font-style:normal;font-weight:100 900;font-display:swap;unicode-range:{cover}}}""" for (subset,cover) in [('cyrillic','U+0400-045F,U+0490-0491,U+2116'),('latin','U+0000-00FF,U+0131,U+0300-036F,U+2000-206F,U+2190-2199,U+2212')]])
    page=page.replace('{{fonts}}',defs).replace('{{license}}','<!--\n'+(fonts/'OFL.txt').read_text()+'\n-->').replace('{{favicon}}',uri(src/'favicon.svg','image/svg+xml'))
    for tag in ('brand.svg','basic.html','progress.html','plan.html','hero.html','workout.html','planner-dialogs.html'):
        page=page.replace('{{'+tag+'}}',read(tag))
    page=page.replace('{{trophy.svg}}',read('art/trophy.svg'))
    styles='\n'.join(read(f) for f in ('base.css','home.css','planner.css','progress.css','profile.css','workout.css','mobile.css'))
    scripts='\n'.join(read(f) for f in ('model.js','core.js','planner.js','progress.js','profile.js','workout.js','app.js'))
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
    for art in ['push','abs','squat','plank','lunge','pull','jack','bridge','dumbbell','stopwatch']:
        if art in ('push','abs'):drawing=read(art+'.svg')
        else:drawing='<svg class="exercise-art '+art+'" viewBox="0 0 196 104" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" fill="none" stroke="#181a18" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.65">'+read('art/'+art+'.svg')+'</svg>'
        ET.fromstring(drawing)
        fragments['art-'+art]=drawing
    page=page.replace('{{templates}}','\n'.join('<template id="'+key+'">'+data+'</template>' for key,data in fragments.items()))
    page=re.sub(r'{{icon:([\w-]+)}}',r'<svg class="icon" aria-hidden="true" focusable="false"><use href="#i-\1"/></svg>',page)
    assert '{{' not in page
    return '\n'.join(line.rstrip() for line in page.splitlines())+'\n'
def build_site(single):
    pwa=base/'pwa'
    target=base/'docs'
    target.mkdir(exist_ok=True)
    (target/'icons').mkdir(exist_ok=True)
    (target/'.nojekyll').write_text('')
    html=single.replace('</head>',(pwa/'head.html').read_text(encoding='utf-8')+'</head>')
    html=html.replace('</script>',(pwa/'register.js').read_text(encoding='utf-8')+'</script>')
    version=hashlib.sha256(html.encode('utf-8'))
    for resource in ['manifest.webmanifest','icons/apple-touch-icon.png','icons/tempo-192.png','icons/tempo-512.png','icons/tempo-maskable.png']:
        data=(pwa/resource).read_bytes()
        (target/resource).write_bytes(data)
        version.update(data)
    service=(pwa/'sw.js').read_text(encoding='utf-8').replace('BUILD_VERSION',version.hexdigest()[:16])
    (target/'index.html').write_text(html,encoding='utf-8')
    (target/'sw.js').write_text(service,encoding='utf-8')
    print('Built docs/index.html and offline assets')
if __name__=='__main__':
    standalone=render()
    build_site(standalone)
    if '--standalone' in sys.argv:
        (base/'tracker.html').write_text(standalone,encoding='utf-8')
        print('Built standalone tracker.html')
