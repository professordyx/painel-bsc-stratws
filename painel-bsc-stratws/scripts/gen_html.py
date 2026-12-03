"""Gera files/index.html do painel a partir de um módulo de conteúdo do cliente.
Uso: python3 gen_html.py conteudo_cliente.py saida/index.html [--blob-cliente /_blob/ID --blob-inst /_blob/ID]
Sem os blobs, os logos ficam como @@CLIENTE@@ e @@INST@@ (o build_local.py troca por base64)."""
import sys, os, json, importlib.util
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import bsc_html

args = sys.argv[1:]
src, dst = args[0], args[1]
opt = dict(zip(args[2::2], args[3::2]))
spec = importlib.util.spec_from_file_location('conteudo', os.path.abspath(src))
C = importlib.util.module_from_spec(spec)
spec.loader.exec_module(C)
html = bsc_html.build(C)
if '--blob-cliente' in opt: html = html.replace('@@CLIENTE@@', opt['--blob-cliente'])
if '--blob-inst' in opt: html = html.replace('@@INST@@', opt['--blob-inst'])
assert '"' not in html and '\\' not in html, 'O HTML não pode ter aspas duplas nem barra invertida'
open(dst, 'w').write(html)
n = len(json.dumps({'text': html}, ensure_ascii=False).encode())
print(f'{dst}: {len(html.encode())} bytes; payload JSON {n} bytes', '(OK < 64 KB)' if n < 63000 else '(ACIMA DO LIMITE: encurte textos)')
