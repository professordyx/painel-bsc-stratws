# Aprendizados e armadilhas (clientes-piloto, dez./2026)

## Stratws
- `tenantId` é obrigatório em toda chamada. Pegue em `tenant_list_organizations`.
- Um usuário administrador sem vínculo à UG pode não enxergar indicadores. Se `indicator_list` vier vazio, confirme a UG com o usuário antes de concluir que não há dados.
- `indicator_list` traz `ActionPlanIds` por indicador: são os ids que alimentam `tasks_list`. Planos vazios devolvem zero tarefas, e isso é um achado, não erro.
- Registros com `*` no início do nome (e `AvailableDrilldownTypes: ["PorItens"]`) são **objetivos estratégicos**, não KPIs. Eles quase nunca têm valores. O `calcs.js` separa `tipo: objetivo | kpi` e mede cobertura só sobre os KPIs. Num dos clientes-piloto, 11 dos 42 registros eram objetivos.
- Os campos `Color` (Vermelho, Amarelo, Verde, Azul, SemCor) e `AchievementPercentage` vêm calculados pela API. Nunca recalcule. `SemCor` com real e sem meta vira `sem_farol`. `AchievementComparable: false` com cor vira `nao_comparavel` (meta zero).
- `problem_solutions_list` devolve `Name`, `Code`, `Owner`, `Method`, `Classification`, `PlannedCompletionDate`, `CompletedAt`, `ResultArea`.
- `project_list` exige `searchText` e `number`: passe `""`.

## Datasets ao vivo (tipo Data/Dashboard)
- **Nenhum `null` nos args.** `null` faz a página falhar com "An error occurred invoking …". Use o id da UG, strings vazias e números explícitos. O `datasets.py` recusa `null`.
- Cada chamada de `db_write` deve ter menos de 64 KB. Grave um arquivo por chamada (`style.css`, `calcs.js`, `draw.js`, `index.html`). O `gen_html.py` informa o tamanho do payload; acima de ~63 KB, encurte textos ou use as marcas compactas (já adotadas).
- Os arquivos não podem ter aspas duplas nem barra invertida (atributos com aspas simples, texto com aspas tipográficas “ ”, regex com classes `[(]` em vez de `\(`).
- O hook de segurança bloqueia `innerHTML`: todo DOM é criado com `h()` e `textContent`.
- Regra de um escritor (`<meta name='dash-one-writer'>`): scripts só preenchem elementos com `data-draw`; texto fixo fica no HTML, nas duas línguas.
- Depois de gravar, leia `data/users/<id>/check` e `.../runs` (id em `db_whoami`). `still_loading` na primeira abertura costuma ser o pedido de autorização do conector na tela do usuário.

## Cálculos
- **Mês de referência:** último mês cujo prazo de lançamento venceu (`diaFechamento`, padrão 15). Sem isso, no início do mês todos os indicadores mensais aparecem desatualizados.
- **Meta sem valor real** só conta até o mês de referência; meses futuros com meta ficam neutros na matriz e na evolução.
- **Acumulado:** soma do real ÷ soma da meta nos meses em que os dois existem. Só para fluxo em R$ (receita, lucro, margem de contribuição). Margens percentuais, índices e estoques (backlog) não se somam.
- **Mudança de meta:** o alerta `regua` dispara quando a meta de um KPI cresce ≥ 3× dentro do ano. Num cliente-piloto, explicou parte do vermelho comercial (Kahneman, 2011: ancoragem).
- A barra de tarefas usa `andamentoPrazo` (em andamento sem atraso) para não contar duas vezes as tarefas em andamento atrasadas.
- Alertas agrupados (um item para todos os vermelhos, um para mês × acumulado, um para metas sem real) evitam listas de 25 itens.

## Escrita (padrão do autor)
- Sem travessão como ênfase, sem “crucial/fundamental/essencial”, sem “não só… mas também”, sem gerúndio de fechamento, sem metáforas; sujeito perto do verbo.
- Cada número citado no texto usa uma marca viva (`val`, `ac`, `r`, `pc`). Número digitado à mão só quando é uma descrição da série (ex.: “de 33% a 93%”) e a data de redação está no painel.
- Quando o dado não permite afirmar: “Não é possível afirmar com os dados disponíveis.”
- Referências APA 7 verificadas; não incluir obra não consultada.

## Logos
- Segundo logo: `assets/logo-institucional.svg` (troque pelo da sua instituição). Logo do cliente: arquivo do usuário, enviado como asset no modo A ou embutido em base64 no modo B. Logo branco sobre fundo escuro funciona dentro da placa branca com `border-radius` (classe `up-logo-bkm`).

## Publicação em servidor (modo B)
- Gere o arquivo com `build_local.py --snapshot DD/MM/AAAA`. Os dados ficam congelados e a página não depende de conector.
- Se os dados forem do cliente, publique em pasta protegida por senha (autenticação básica do servidor web) e com `noindex`.
- O seletor de idioma na versão autônoma usa links `?lang=pt|es` (o `shim.js` lê o parâmetro e guarda a escolha no navegador).
