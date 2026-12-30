#!/usr/bin/env python3
"""Inscrit le nom de domaine dans le site : adresses officielles, image de partage, plan du site.

Usage :  python3 outils/domaine.py www.mon-domaine.fr
On peut le relancer sans risque si l'adresse change.
"""
import json
import pathlib
import re
import sys

RACINE = pathlib.Path(__file__).resolve().parent.parent
PAGES = {
    'index.html': '/',
    'site-internet-artisan.html': '/site-internet-artisan',
    'site-internet-commerce-restaurant.html': '/site-internet-commerce-restaurant',
    'legal.html': '/legal',
    'privacy.html': '/privacy',
}
# Seulement les pages à montrer dans Google : les pages légales sont en « noindex ».
PLAN = [c for c in PAGES.values() if c not in ('/legal', '/privacy')]


def main():
    if len(sys.argv) != 2 or not re.fullmatch(r'([a-z0-9-]+\.)+[a-z]{2,}', sys.argv[1]):
        sys.exit('Usage : python3 outils/domaine.py www.mon-domaine.fr  (sans https:// ni barre finale)')
    base = 'https://' + sys.argv[1]

    for page, chemin in PAGES.items():
        f = RACINE / page
        s = f.read_text(encoding='utf-8')
        s = re.sub(r'\n  <link rel="canonical"[^>]*>', '', s)
        s = re.sub(r'\n  <meta property="og:url"[^>]*>', '', s)
        bloc = f'\n  <link rel="canonical" href="{base}{chemin}">'
        if chemin in PLAN:
            bloc += f'\n  <meta property="og:url" content="{base}{chemin}">'
            s = re.sub(r'(<meta (?:property="og:image"|name="twitter:image") content=")[^"]*(")', rf'\g<1>{base}/og-image.png\g<2>', s)
            s = re.sub(r'(<script type="application/ld\+json" id="fiche">\n)(.*?)(\n  </script>)',
                       lambda m: m[1] + fiche(m[2], base) + m[3], s, flags=re.S)
        s = re.sub(r'(</title>)', lambda m: m[1] + bloc, s, count=1)
        f.write_text(s, encoding='utf-8')

    urls = ''.join(f'  <url><loc>{base}{c}</loc></url>\n' for c in PLAN)
    (RACINE / 'sitemap.xml').write_text(
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        f'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n{urls}</urlset>\n', encoding='utf-8')
    (RACINE / 'robots.txt').write_text(f'User-agent: *\nAllow: /\n\nSitemap: {base}/sitemap.xml\n', encoding='utf-8')
    print(f'Adresse {base} inscrite dans {", ".join(PAGES)}, robots.txt et sitemap.xml.')


def fiche(texte, base):
    """Remplace l'ancienne adresse par la nouvelle partout dans la fiche destinée à Google."""
    d = json.loads(texte)
    for bloc in d['@graph']:
        if bloc['@type'] == 'WebSite':
            bloc['alternateName'] = base.removeprefix('https://').removeprefix('www.')
    brut = re.sub(r'https://(?!schema\.org)[a-z0-9.-]+(?=/)', base, json.dumps(d, ensure_ascii=False, indent=2))
    return '\n'.join('  ' + l for l in brut.splitlines())


main()
