---
name: painel-bsc-stratws
description: Constrói o painel BSC de um cliente a partir do Stratws (faróis, mês × acumulado, planos de ação, iniciativas, alertas, análises por perspectiva, PT/ES, Knaflic e Kahneman). Use quando pedirem painel, dashboard ou scorecard de desempenho estratégico com dados do Stratws.
---

# Painel BSC · Stratws

Gera um painel de desempenho estratégico para um cliente do Stratws: faróis dos indicadores por perspectiva do Balanced Scorecard, comparação do último mês com o acumulado do ano, matriz mensal, evolução real × meta, planos de ação, iniciativas atrasadas, alertas críticos, leitura e recomendações por perspectiva e perguntas de Sistema 2. Tudo em português e espanhol, com seletor.

Leia `references/aprendizados.md` antes de começar: ele lista as armadilhas conhecidas.

## Dois modos de entrega

| Modo | Onde | Resultado |
|---|---|---|
| **A. Painel ao vivo** | Claude (claude.ai, desktop, Cowork) com o tipo de artefato Data/Dashboard | Artefato com consultas ao vivo no conector Stratws, executadas com o acesso de quem abre |
| **B. Painel autônomo** | Qualquer agente com execução de código (ChatGPT, Codex, Claude Code etc.) | Um único arquivo HTML com os dados congelados na data (`build_local.py --snapshot`) |

Os dois modos usam os mesmos cálculos (`assets/calcs.js`), desenhos (`assets/draw.js`) e textos. Se o ambiente não tiver o tipo de artefato Data/Dashboard, use o modo B.

## Arquivos

| Arquivo | Papel | Edita por cliente? |
|---|---|---|
| `assets/calcs.js` | loaders e cálculos (`ind`, `porPerspectiva`, `planos`, `acumulado`, `resumo`) | só o bloco `window.BSC_CFG` |
| `assets/draw.js` | desenhos, alertas e textos dinâmicos PT/ES | só os nomes das perspectivas (`T.pt.persp`, `T.es.persp`), se necessário |
| `assets/style.css` | tokens visuais | cores `--up-roxo`, `--up-roxo-deep`, `--up-lilas` |
| `assets/logo-institucional.svg` | segundo logo do cabeçalho (sua instituição) | trocar pelo seu |
| `assets/shim.js`, `assets/tokens.css` | ambiente do modo B | não |
| `scripts/bsc_html.py` | esqueleto da página e marcas vivas | não |
| `scripts/conteudo_exemplo.py` | conteúdo completo de um exemplo fictício | copiar e reescrever |
| `scripts/gen_html.py` | gera `index.html` a partir do conteúdo | não |
| `scripts/datasets.py` | gera as operações `db_write` dos datasets (modo A, sem `null`) | não |
| `scripts/sim.js` | simula os cálculos com respostas salvas | não |
| `scripts/build_local.py` | gera o HTML autônomo (teste ou `--snapshot`) | não |
| `scripts/verificar.py` | captura telas e lista erros no Chromium | não |

Copie a skill para uma pasta de trabalho do cliente antes de editar.

## Fluxo

Crie uma lista de tarefas com as etapas abaixo.

### 1. Localizar o cliente no Stratws (conector MCP)
1. `tenant_list_organizations` → `tenantId` (obrigatório em todas as chamadas).
2. `management_plan_list` → plano do ano (`managementPlanId`).
3. `management_unit_list` → unidade gerencial (`managementUnitId`). Se houver várias, pergunte qual.
4. `indicator_list` com `managementUnitId` e `take: 200`.
5. `indicator_list_values` com os UIDs, `frequency: Monthly`, ano inteiro, `valueType: Apurado`.
6. `tasks_list` com todos os `ActionPlanIds` dos indicadores (`take: 200`), `problem_solutions_list` com a UG e `project_list` com `searchText: ""` e `number: ""`.

Salve cada resposta bruta em `resp/indicadores.json`, `valores.json`, `tarefas.json`, `solucoes.json` e `projetos.json`. Se a UG vier vazia, diga ao usuário e peça o vínculo; não invente dados.

### 2. Configurar
1. Em `assets/calcs.js`, edite `window.BSC_CFG`:
   - `persp`: área de resultado → `fin | cli | pro | apr`. A chave pode ser o nome exato da área (ex.: `'Clientes y Mercado': 'cli'`) ou o primeiro caractere de áreas numeradas (`'1': 'fin'`).
   - `acumulado`: regex dos KPIs de fluxo em R$ (receita, lucro, margem de contribuição). `''` desliga a seção.
   - `receitaPrincipal`: regex do KPI mostrado no cartão de acumulado.
   - `ano` e `diaFechamento` (dia do mês seguinte em que o lançamento vence).
2. Ajuste `T.pt.persp` e `T.es.persp` em `draw.js` se o cliente usar nomes próprios de perspectiva.
3. Troque as três cores de marca em `style.css` e o `assets/logo-institucional.svg`.
4. `node scripts/sim.js assets/calcs.js resp` e confira cobertura, faróis por perspectiva, acumulado, planos e lacunas. Leia a série mês a mês dos KPIs (real, meta, cor) para entender a história.

### 3. Escrever a análise
Copie `scripts/conteudo_exemplo.py` para `conteudo_<cliente>.py` e reescreva todo o texto a partir dos dados do cliente:
- `MENSAGEM`: manchete do topo, com a conclusão em duas ou três frases.
- `PERSPECTIVAS`: quatro cartões `persp(...)` com leitura e três ou quatro recomendações acionáveis, em PT e ES.
- `PERGUNTAS`: cinco ou seis `q(...)`, cada uma ligada a uma armadilha de julgamento de Kahneman (2011), com evidência dos dados e um teste.
- `ROTEIRO`: três blocos de 30 dias.
- `TILE_PERSP`, `ACUMULADO` (ou `None`), `MAPEAMENTO`, `REFS_EXTRA`, `U` (apelidos de UID), `AUTOR`, `LOGO_INST_ALT`.

Todo número citado no texto usa `val()`, `ac()`, `r()` ou `pc()`, para continuar ligado aos dados. Confira cada afirmação contra a série. O que não puder ser sustentado pelos dados deve ser dito explicitamente.

### 4. Gerar e testar
```bash
npm i d3@7                      # uma vez, para o teste local
python3 scripts/gen_html.py conteudo_<cliente>.py index.html
python3 scripts/build_local.py assets index.html resp logo_cliente.png local.html
python3 scripts/verificar.py "$(pwd)/local.html"      # repita com o argumento es
```
Inspecione `desk.png` e `mob.png`. Corrija erros, marcas vazias, títulos que não leem bem e alertas excessivos. O payload do `index.html` deve ficar abaixo de 64 KB (o `gen_html.py` informa).

### 5A. Publicar ao vivo (Claude)
1. Liste os tipos de artefato e crie um a partir do tipo Data/Dashboard, com o título “Painel BSC · <Cliente> <ano>”.
2. Envie o logo do cliente e o institucional como assets; regenere o HTML com `--blob-cliente /_blob/… --blob-inst /_blob/…`.
3. Monte `cliente.json` (modelo em `scripts/cliente_exemplo.json`) e grave a saída de `python3 scripts/datasets.py cliente.json` com um `db_write`.
4. Grave `files/style.css`, `files/calcs.js`, `files/draw.js` e `files/index.html`, um por chamada (`op: set`, `data: {text}`).
5. Leia `data/users/<id>/check` e `runs` após ~30 s. `passed` encerra. `still_loading` na primeira abertura costuma ser a autorização do conector na tela do usuário. `failed`: corrija pelo que o `check` aponta.

### 5B. Entregar o HTML autônomo (qualquer ferramenta)
```bash
python3 scripts/build_local.py assets index.html resp logo_cliente.png painel-<cliente>.html --snapshot DD/MM/AAAA
```
O modo fotografia congela a data de referência, troca as frases “ao vivo” por “fotografia dos dados de DD/MM/AAAA” e transforma o seletor de idioma em links `?lang=pt|es`. Entregue o arquivo ou publique-o num servidor (de preferência com senha, se os dados forem do cliente).

## Entrega
Diga em poucas linhas o que o painel mostra (achados principais, com números), as decisões metodológicas (mês de referência, objetivos fora da contagem, regra do acumulado), quem consegue ver os dados e a data dos textos. Referências:

- Kahneman, D. (2011). *Thinking, fast and slow*. Farrar, Straus and Giroux.
- Kaplan, R. S., & Norton, D. P. (1996). *The balanced scorecard: Translating strategy into action*. Harvard Business School Press.
- Knaflic, C. N. (2015). *Storytelling with data: A data visualization guide for business professionals*. Wiley.
