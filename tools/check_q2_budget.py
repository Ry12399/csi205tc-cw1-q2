import json,re
from pathlib import Path
from hashlib import sha256
from urllib.parse import urlsplit, urljoin
from html.parser import HTMLParser
from collections import Counter
ROOT = Path(__file__).resolve().parents[1]
META = ROOT / "q2-budget.json"
class Resources(HTMLParser):
    def __init__(self):
        super().__init__()
        self.refs=[]
    def handle_starttag(self, tag, attrs):
        at=dict(attrs)
        for key in ('src','srcset'):
            if key in at and (key=='srcset' or tag not in ('img','script')):
                raise ValueError(f"Unexpected resource tag or attribute: {tag} {key}")
        if tag in ('script','img') and at.get('src'):
            if at.get('loading')=='lazy':
                raise ValueError(f"Unexpected lazy resource: {at['src']}")
            self.refs.append(('js' if tag=='script' else 'images',at['src']))
        if tag=='link':
            if at.get('rel')=='stylesheet':
                self.refs.append(('css',at['href']))
            else:
                raise ValueError(f"Unexpected link resource: {at.get('rel')}")
        if tag=='style' and re.search(r'url\(|@import', self.get_starttag_text() or '', re.I):
            raise ValueError("Unexpected embedded CSS resource")
def inspect(page):
    h=Resources()
    h.feed((ROOT/page).read_text(encoding='utf-8'))
    counts=Counter(html=1,css=0,js=0,images=0)
    fragments=[page]
    for kind, raw in h.refs:
        u=urlsplit(raw)
        if u.scheme or u.netloc or raw.startswith("/") or u.query or u.fragment:
            raise ValueError(f"Non-local or unstable resource {raw}")
        rel=urljoin('/'+page,raw).lstrip('/')
        if rel in fragments:
            raise ValueError(f"Duplicate resource {rel}")
        fragments.append(rel); counts[kind]+=1
    files={}
    for rel in fragments:
        raw=(ROOT/rel).read_bytes()
        if rel.endswith('.css') and re.search(rb'@import|url\s*\(',raw,re.I):
            raise ValueError(f"Unexpected nested resource in {rel}")
        files[rel]={'bytes':len(raw),'sha256':sha256(raw).hexdigest()}
    return {"counts":dict(counts),"bytes":sum(x["bytes"] for x in files.values()),"files":files}
def main():
    from sys import argv
    data=json.loads(META.read_text(encoding='utf-8'))
    actual={}
    for page,wanted in data['pages'].items():
        found=inspect(page); actual[page]=found
        assert (found['counts'],found['bytes'])==(wanted['counts'],wanted['bytes']), (page,found)
        assert set(found['files'])==set(wanted['baseline_files']), (page, "The resource paths changed")
        if '--record' not in argv:
            assert found['files']==wanted['release_files'], (page, "Release fingerprint changed")
        print(f"{page}: {sum(found['counts'].values())} first-load resources, {found['bytes']:,} raw bytes")
    if '--record' in argv:
        for page,found in actual.items(): data['pages'][page]['release_files']=found['files']
        META.write_text(json.dumps(data,indent=2)+'\n',encoding='utf-8')
    if '--coursework-manifest' in argv:
        path=Path(argv[argv.index('--coursework-manifest')+1])
        files={name:meta for item in actual.values() for name,meta in item['files'].items()}
        pages=[]
        import posixpath
        for n,data in actual.items():
            start=posixpath.dirname(n) or '.'
            pages.append({'name':n,'path':'website/'+n,**data['counts'],'local_resources':[posixpath.relpath(p,start) for p in sorted(data['files'])]})
        resources=[{'path':'Question2/website/'+n,'url_path':n,'sha256':v['sha256'],'type':Path(n).suffix[1:]} for n,v in sorted(files.items())]
        path.write_text(json.dumps({'format':1,'site_root':'Question2/website','pages':pages,'resources':resources},indent=2)+'\n',encoding='utf-8')
if __name__=='__main__': main()
