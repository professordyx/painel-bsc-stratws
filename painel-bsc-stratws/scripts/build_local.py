"""Monta uma versão HTML autônoma (um único arquivo) do painel, com respostas salvas do Stratws embutidas.
Serve para teste visual local e, com --snapshot, como entrega final em qualquer ferramenta (ChatGPT, Codex,
VPS, e-mail): os dados ficam congelados na data informada.

Uso:
  python3 build_local.py <dir_assets> <index.html> <dir_respostas> <logo_cliente> <saida.html> [--snapshot DD/MM/AAAA] [--logo-inst arquivo]

dir_assets: calcs.js, draw.js, style.css configurados para o cliente (tokens.css, shim.js e logo-institucional.svg vêm da skill).
dir_respostas: indicadores.json, valores.json, tarefas.json, solucoes.json, projetos.json (respostas brutas das tools do Stratws).
Requer d3 v7: npm i d3@7 (ou defina D3_PATH apontando para d3.min.js)."""
import json, base64, sys, os, glob, re
args = sys.argv[1:]
A, H, R, LOGO, OUT = args[:5]
opt = dict(zip(args[5::2], args[6::2]))
SK = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'assets')
def rd(p): return open(p, encoding='utf-8').read()
def resp(n):
    p = os.path.join(R, n + '.json')
    return json.load(open(p, encoding='utf-8')) if os.path.exists(p) else {}
raw = {k: resp(k) for k in ['indicadores', 'valores', 'tarefas', 'solucoes', 'projetos']}
rawjs = json.dumps(raw, ensure_ascii=False).replace('</', '<\\/')
html = rd(H)
html = html.split("<link rel='stylesheet' href='style.css'>\n", 1)[1].replace("<script src='calcs.js'></script>\n<script src='draw.js'></script>\n", '')
def b64(p):
    m = 'image/svg+xml' if p.endswith('.svg') else 'image/png' if p.endswith('.png') else 'image/jpeg'
    return f'data:{m};base64,' + base64.b64encode(open(p, 'rb').read()).decode()
html = html.replace('@@CLIENTE@@', b64(LOGO)).replace('@@INST@@', b64(opt.get('--logo-inst', os.path.join(SK, 'logo-institucional.svg'))))
calcs, draw = rd(os.path.join(A, 'calcs.js')), rd(os.path.join(A, 'draw.js'))
snap = opt.get('--snapshot')
if snap:
    d, m, y = snap.split('/')
    iso = f'{y}-{m}-{d}T15:00:00Z'
    calcs = calcs.replace('const hoje = new Date();', f"const hoje = new Date('{iso}');")
    draw = draw.replace('const today = new Date();', f"const today = new Date('{iso}');")
    reps = [(r'dados ao vivo do Stratws; análises redigidas em [0-9/]+', f'fotografia dos dados do Stratws em {snap}'),
            (r'datos en vivo de Stratws; análisis redactados el [0-9/]+', f'instantánea de los datos de Stratws del {snap}'),
            (r'A lista se recalcula a cada abertura do painel\.', f'A lista foi calculada com os dados de {snap}.'),
            (r'La lista se recalcula cada vez que se abre el panel\.', f'La lista se calculó con los datos del {snap}.'),
            (r'Os números de cada cartão são calculados ao vivo\.', f'Os números de cada cartão vêm dos dados de {snap}.'),
            (r'Los números de cada tarjeta se calculan en vivo\.', f'Los números de cada tarjeta provienen de los datos del {snap}.'),
            (r'consultas ao vivo no Stratws (\([^)]*\)), executadas com o acesso de quem abre o painel\.', rf'dados extraídos do Stratws em {snap} \1. Esta versão não se atualiza sozinha.'),
            (r'consultas en vivo en Stratws (\([^)]*\)), ejecutadas con el acceso de quien abre el panel\.', rf'datos extraídos de Stratws el {snap} \1. Esta versión no se actualiza sola.')]
    for a, b in reps: html = re.sub(a, b, html)
    html = re.sub(r"<button type='button' data-lang='(pt|es)' aria-pressed='(true|false)'>(PT|ES)</button>", r"<a href='?lang=\1' role='button' data-lang='\1' aria-pressed='\2'>\3</a>", html)
d3p = os.environ.get('D3_PATH') or (glob.glob('**/dist/d3.min.js', recursive=True) + glob.glob(os.path.expanduser('~') + '/**/dist/d3.min.js', recursive=True))[0]
css = rd(os.path.join(SK, 'tokens.css')) + rd(os.path.join(A, 'style.css'))
titulo = (re.search(r"<p class='up-eyebrow'><span data-l='pt' lang='pt-BR'>([^<]*)</span>", html) or [None, 'Painel BSC'])[1]
doc = f"""<!DOCTYPE html>
<html lang='pt-BR'><head><meta charset='utf-8'><meta name='viewport' content='width=device-width, initial-scale=1'>
<meta name='robots' content='noindex, nofollow'><meta http-equiv='Cache-Control' content='no-cache'>
<title>Painel BSC · {titulo}</title>
<link href='https://fonts.googleapis.com/css2?family=Exo+2:wght@300;400;500;600;700&family=Inter:wght@400;500;600;700&display=swap' rel='stylesheet'>
<style>{css}</style></head><body><main class='up-wrap'>{html}</main>
<script>{rd(d3p)}</script><script>window.UP_RAW = {rawjs};</script><script>{rd(os.path.join(SK, 'shim.js'))}</script>
<script>{calcs}</script><script>{draw}</script><script>window.UP_START();</script></body></html>"""
open(OUT, 'w', encoding='utf-8').write(doc)
print(OUT, len(doc.encode()), 'bytes', '(snapshot ' + snap + ')' if snap else '(teste)')
