# ⚙️ Configuração por cliente

Tudo o que muda de um cliente para outro fica em quatro lugares. O resto do código não precisa ser tocado.

## 1. `assets/calcs.js` → bloco `window.BSC_CFG`

```js
window.BSC_CFG = {
  persp: {'1': 'fin', '2': 'cli', '3': 'pro', '4': 'apr'},
  acumulado: '^P[12] - (ROB|LL|MC) ',
  receitaPrincipal: '^P1 - ROB da Exemplar',
  ano: 2026,
  diaFechamento: 15
};
```

| Campo | O que é | Exemplos |
|---|---|---|
| `persp` | área de resultado do Stratws → perspectiva BSC (`fin`, `cli`, `pro`, `apr`) | áreas numeradas: `{'1': 'fin', …}` · áreas nomeadas: `{'Financiero': 'fin', 'Clientes y Mercado': 'cli', 'Procesos Internos': 'pro', 'Académico': 'pro', 'Clima Interno': 'apr'}` |
| `acumulado` | regex dos KPIs de **fluxo em R$** somados no acumulado do ano | `'^Receita|^Lucro'` · `''` desliga a seção |
| `receitaPrincipal` | regex do KPI do cartão de acumulado (Sistema 1) | `'^P1 - Receita bruta'` |
| `ano` | ano do plano de gestão | `2027` |
| `diaFechamento` | dia do mês seguinte em que o lançamento vence | `10`, `15` |

Regras que o código já aplica:
- registros com `*` no início do nome são **objetivos estratégicos**: ficam fora da cobertura e dos faróis;
- o **mês de referência** é o último cujo prazo de lançamento venceu;
- o **acumulado** soma real e meta só nos meses em que os dois existem; margens percentuais e estoques não entram.

## 2. `assets/style.css` → cores da marca

```css
.up {
  --up-roxo: #501334;       /* cor principal do cliente (faixa do cabeçalho) */
  --up-roxo-deep: #3A0D26;  /* tom escuro da mesma cor */
  --up-lilas: #7A2A55;      /* cor de apoio (perspectiva de clientes, perguntas) */
}
```

As cores de status (verde, âmbar, vermelho, azul de superação) ficam fixas para manter a leitura entre clientes.

## 3. Logos

- `assets/logo-institucional.svg`: o segundo logo do cabeçalho (sua consultoria, escola ou empresa). Troque pelo seu.
- Logo do cliente: PNG ou SVG enviado na conversa. No modo ao vivo vira um asset do artefato; no modo autônomo é embutido em base64.

## 4. `conteudo_<cliente>.py` → o texto

Copie `scripts/conteudo_exemplo.py` e reescreva:

| Variável | Conteúdo |
|---|---|
| `CLIENTE`, `PLANO_PT/ES`, `ANO`, `DATA`, `AUTOR`, `LOGO_INST_ALT` | identificação |
| `U` | apelidos dos UIDs citados no texto (`'rob': '<uid>'`) |
| `MENSAGEM` | manchete do topo (PT, ES) |
| `TILE_PERSP` | cartão da perspectiva mais crítica |
| `ACUMULADO` | cartão e seção mês × acumulado, ou `None` |
| `PERSPECTIVAS` | quatro `persp(...)`: leitura + recomendações |
| `PERGUNTAS` | `q(...)`: armadilha, pergunta, evidência e teste |
| `ROTEIRO` | três `road(...)` de 30 dias |
| `MAPEAMENTO`, `REFS_EXTRA` | rodapé metodológico |

### Marcas vivas

Números no texto nunca são digitados: use as funções e eles se atualizam com os dados.

| Função | Mostra | Exemplo |
|---|---|---|
| `val('rob', '2026-10', 'pct')` | campo de um indicador num mês (`real`, `meta`, `pct`; formato `'brl'` ou `'pct'`) | `99,5%` |
| `ac('rob')` / `ac('rob', 'pctMes')` | acumulado do ano / último mês | `84%` |
| `r('vermelhos')` | campo do resumo geral | `10` |
| `pc('cli', 'vermelhos')` | campo por perspectiva | `7` |

### Limites técnicos

- Sem aspas duplas nem barra invertida no HTML (o `gen_html.py` verifica).
- `index.html` com payload abaixo de 64 KB (o `gen_html.py` informa o tamanho).
