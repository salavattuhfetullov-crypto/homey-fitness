"""Build the static site with Python 3 and esbuild 0.25.12. Run python build.py [path-to-esbuild]."""
from pathlib import Path
import hashlib
import subprocess
import sys

root = Path(__file__).resolve().parent
esbuild = sys.argv[1] if len(sys.argv) > 1 else 'esbuild'


def bundle(entry, *options):
    return subprocess.check_output([
        esbuild, entry, '--format=esm', '--bundle', '--minify', '--legal-comments=eof',
        '--charset=utf8', '--target=es2022', *options
    ], cwd=root).decode('utf-8')


# The current workout is usable even while the 3D module is downloading.
drive = bundle('coast.js')
version = hashlib.sha256(drive.encode()).hexdigest()[:12]
preview = bundle('entry.js')
preview_version = hashlib.sha256(preview.encode()).hexdigest()[:12]
app = bundle('app.js', '--external:./coast.js', '--external:./entry.js')
app = app.replace('./entry.js', f'./preview-runtime.js?v={preview_version}')
(root / 'preview-runtime.js').write_bytes(preview.encode())
lazy_import = 'import("./coast.js")'
if lazy_import not in app or '</script' in app.lower():
    raise RuntimeError('Check lazy import or inline script escaping')
app = app.replace('./coast.js', f'./drive-runtime.js?v={version}')
styles = '\n'.join((root / (name + '.css')).read_text(encoding='utf8')
                   for name in ['training', 'achievements', 'cinema', 'route', 'panels', 'city', 'night'])
styles = subprocess.check_output([
    esbuild, '--loader=css', '--minify-whitespace', '--charset=utf8', '--legal-comments=none'
], cwd=root, input=styles.encode('utf-8')).decode('utf-8')
template = (root / 'index.template.html').read_text(encoding='utf8')
html = template.replace('/* INLINE_CSS */', styles).replace('/* INLINE_APP */', app)
(root / 'drive-runtime.js').write_bytes(drive.encode())
(root / 'index.html').write_bytes(html.encode())
