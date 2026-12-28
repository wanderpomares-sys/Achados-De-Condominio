import csv, math, os, re, sys, unicodedata, html, json
REPO=sys.argv[1]; OUT=os.path.join(REPO,'condominio'); SITE='https://www.achadosdecondominios.com.br'
CITIES=[('mogi-das-cruzes','Mogi das Cruzes'),('suzano','Suzano'),('aruja','Arujá')]
PLAY='https://play.google.com/store/apps/details?id=br.com.achadosdecondominios.app'
def slug(s):
    s=unicodedata.normalize('NFKD',s).encode('ascii','ignore').decode().lower()
    return re.sub(r'[^a-z0-9]+','-',s).strip('-')[:70]
def km(a,b):
    R=6371;la1,lo1,la2,lo2=map(math.radians,[a[0],a[1],b[0],b[1]])
    d=math.sin((la2-la1)/2)**2+math.cos(la1)*math.cos(la2)*math.sin((lo2-lo1)/2)**2
    return 2*R*math.asin(math.sqrt(d))
E=html.escape
def nice(n):
    n=n.strip()
    if n.isupper(): n=n.title()
    return n
CSS='/condominio/estilo.css?v=1'
def page(title,desc,canon,body,ld=None):
    return f'''<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{E(title)}</title><meta name="description" content="{E(desc)}"><link rel="canonical" href="{canon}">
<meta property="og:title" content="{E(title)}"><meta property="og:description" content="{E(desc)}"><meta property="og:image" content="{SITE}/assets/og-image.png"><meta property="og:url" content="{canon}">
<link rel="icon" href="/assets/icons/icon-192.png"><link rel="stylesheet" href="{CSS}">{('<script type="application/ld+json">'+json.dumps(ld,ensure_ascii=False)+'</script>') if ld else ''}</head>
<body><header class="top"><a href="/" class="brand"><img src="/assets/icons/icon-192.png" alt="" width="40" height="40"><span>Achados <b>de Condomínios</b></span></a></header>
<main>{body}</main><footer><a href="/condominio/">Condomínios</a> · <a href="/sobre.html">Sobre e privacidade</a> · <a href="{PLAY}" rel="noopener">Google Play</a></footer></body></html>'''
urls=[]
allcity=[]
for ck,cname in CITIES:
    rows=list(csv.DictReader(open(os.path.join(REPO,'data/condominios',ck+'.csv'),encoding='utf-8'),delimiter=';'))
    items=[];seen={}
    import collections
    cc=collections.Counter((r['lat'],r['lng']) for r in rows)
    for r in rows:
        n=nice(r['nome'])
        if len(n)<3: continue
        try: lat=float(r['lat']);lng=float(r['lng'])
        except: lat=lng=None
        if cc[(r['lat'],r['lng'])]>3: lat=lng=None   # coordenada genérica (centro do bairro), não serve para distância
        s=slug(n) or 'condominio'
        if s in seen:
            s2=slug(n+' '+(r['bairro'] or r['cep']))
            if s2 in seen: s2=s2+'-'+re.sub(r'\D','',r['cep'])[-3:]+str(len(seen))
            s=s2
        seen[s]=1
        items.append(dict(n=n,end=r['endereco'].strip(),b=nice(r['bairro'] or ''),cep=r['cep'].strip(),lat=lat,lng=lng,s=s))
    allcity.append((ck,cname,items))
    for it in items:
        near=[]
        if it['lat'] is not None:
            near=sorted([(km((it['lat'],it['lng']),(o['lat'],o['lng'])),o) for o in items if o is not it and o['lat'] is not None],key=lambda x:x[0])[:8]
        same=[o for o in items if o is not it and o['b'] and o['b']==it['b']][:12]
        cep=re.sub(r'\D','',it['cep']); cepf=(cep[:5]+'-'+cep[5:]) if len(cep)==8 else it['cep']
        q='?c='+__import__('urllib.parse').parse.quote(it['n'])+'&cep='+cep+'&end='+__import__('urllib.parse').parse.quote(it['end'])+'&b='+__import__('urllib.parse').parse.quote(it['b'])+'&cid='+__import__('urllib.parse').parse.quote(cname)+(f"&lat={it['lat']}&lng={it['lng']}" if it['lat'] is not None else '')+'&src=seo'
        canon=f'{SITE}/condominio/{ck}/{it["s"]}/'
        where=', '.join(x for x in [it['b'],cname] if x)
        title=f'{it["n"]} ({where}): desapego, doações e achados dos moradores'
        desc=f'Mural do {it["n"]}, {it["end"]}, {where}: venda e doação entre vizinhos, achados e perdidos e indicação de diarista, eletricista e outros serviços.'
        nh=''.join(f'<li><a href="/condominio/{ck}/{o["s"]}/">{E(o["n"])}</a><span>{("ao lado" if d<0.1 else ("%.1f" % d).replace(".",",")+" km")}</span></li>' for d,o in near)
        sh=''.join(f'<li><a href="/condominio/{ck}/{o["s"]}/">{E(o["n"])}</a></li>' for o in same)
        body=f'''<section class="hero"><p class="crumb"><a href="/condominio/{ck}/">Condomínios em {E(cname)}</a>{(" › "+E(it["b"])) if it["b"] else ""}</p>
<h1>Mural do {E(it["n"])}</h1>
<p class="addr">{E(it["end"])}{(" · "+E(it["b"])) if it["b"] else ""} · {E(cname)} · CEP {E(cepf)}</p>
<p>Desapego, doações, achados e perdidos e indicação de serviços entre os moradores do {E(it["n"])} e dos condomínios perto dele, organizados num só lugar, sem o anúncio se perder no grupo do WhatsApp.</p>
<a class="cta" href="/{q}">Entrar no mural do {E(it["n"])}</a>
<a class="cta2" href="{PLAY}" rel="noopener">Baixar o app na Google Play</a></section>
<section class="box"><h2>O que os moradores fazem no mural</h2><ul class="feat">
<li><b>Vender e doar</b> móveis, eletrodomésticos, roupas e brinquedos para quem mora no mesmo condomínio.</li>
<li><b>Achados e perdidos</b>: chave, controle do portão ou objeto esquecido na garagem ou no salão.</li>
<li><b>Precisa-se</b>: pedir indicação de diarista, eletricista, encanador ou babá de confiança.</li>
<li><b>Vaga de garagem</b>, aulas, eventos e enquetes entre vizinhos.</li></ul>
<p>A entrega é combinada direto entre vizinhos, dentro do condomínio. O cadastro pede só nome e condomínio.</p></section>
{f'<section class="box"><h2>Condomínios perto do {E(it["n"])}</h2><ul class="near">{nh}</ul></section>' if nh else ''}
{f'<section class="box"><h2>Outros condomínios no bairro {E(it["b"])}</h2><ul class="near">{sh}</ul></section>' if sh else ''}'''
        ld={"@context":"https://schema.org","@type":"WebPage","name":title,"about":{"@type":"Residence","name":it["n"],"address":{"@type":"PostalAddress","streetAddress":it["end"],"addressLocality":cname,"addressRegion":"SP","postalCode":cepf,"addressCountry":"BR"}}}
        d=os.path.join(OUT,ck,it['s']); os.makedirs(d,exist_ok=True)
        open(os.path.join(d,'index.html'),'w').write(page(title+' | Achados de Condomínios',desc,canon,body,ld))
        urls.append(canon)
    # city page
    byb={}
    for it in items: byb.setdefault(it['b'] or 'Outros bairros',[]).append(it)
    secs=''.join(f'<section class="box"><h2>{E(b)}</h2><ul class="near cols">'+''.join(f'<li><a href="/condominio/{ck}/{o["s"]}/">{E(o["n"])}</a></li>' for o in sorted(v,key=lambda x:x['n']))+'</ul></section>' for b,v in sorted(byb.items()))
    body=f'''<section class="hero"><p class="crumb"><a href="/condominio/">Condomínios</a></p><h1>Condomínios em {E(cname)}</h1>
<p>{len(items)} condomínios de {E(cname)}, por bairro. Escolha o seu para entrar no mural de desapego, doações, achados e perdidos e indicação de serviços entre vizinhos.</p>
<a class="cta" href="/?src=seo-cidade">Abrir o Achados de Condomínios</a></section>{secs}'''
    canon=f'{SITE}/condominio/{ck}/'
    os.makedirs(os.path.join(OUT,ck),exist_ok=True)
    open(os.path.join(OUT,ck,'index.html'),'w').write(page(f'Condomínios em {cname}: desapego e classificados entre vizinhos | Achados de Condomínios',f'Lista de {len(items)} condomínios de {cname} por bairro, com mural de venda, doação, achados e perdidos e indicação de serviços entre moradores.',canon,body))
    urls.append(canon)
body='<section class="hero"><h1>Condomínios</h1><p>Escolha a cidade e encontre o mural do seu condomínio.</p></section><section class="box"><ul class="near">'+''.join(f'<li><a href="/condominio/{ck}/">{E(cn)}</a><span>{len(it)} condomínios</span></li>' for ck,cn,it in allcity)+'</ul></section>'
open(os.path.join(OUT,'index.html'),'w').write(page('Condomínios atendidos | Achados de Condomínios','Cidades e condomínios com mural de desapego, doações e achados entre vizinhos.',SITE+'/condominio/',body))
urls.insert(0,SITE+'/condominio/'); urls.insert(0,SITE+'/')
with open(os.path.join(REPO,'sitemap.xml'),'w') as f:
    f.write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+''.join(f'<url><loc>{u}</loc></url>\n' for u in urls)+'</urlset>\n')
open(os.path.join(REPO,'robots.txt'),'w').write(f'User-agent: *\nAllow: /\nSitemap: {SITE}/sitemap.xml\n')
print(len(urls))
