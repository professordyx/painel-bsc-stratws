# Biblioteca do painel BSC Stratws: marcas vivas (data-draw) e esqueleto fixo da página.
# O conteúdo próprio de cada cliente (manchete, análises, perguntas, roteiro) fica em um
# módulo de conteúdo; ver conteudo_exemplo_bkm.py. Regras: aspas simples nos atributos,
# aspas tipográficas no texto, nenhuma aspa dupla nem barra invertida.

U = {}  # apelidos de UID; o módulo de conteúdo preenche com U.update({...})


def val(k, mes, field, fmt=None):
    """Valor de um indicador num mês (dataset valores). fmt: 'brl', 'pct' ou None."""
    u = U[k]
    f = f" data-fmt='{fmt}'" if fmt else ''
    return f"<b data-draw='val' data-field='{field}'{f} data-source='valores' data-where='uid={u}&amp;mes={mes}&amp;tipo=Apurado'>—</b>"


def ac(k, field='pctAc'):
    """Acumulado do ano (calc acumulado). field: pctAc, pctMes, realAc, metaAc, meses."""
    u = U[k]
    return f"<b data-draw='ac' data-field='{field}' data-source='acumulado' data-where='uid={u}'>—</b>"


def r(field, fmt=None, tag='b'):
    """Campo do calc resumo (uma linha)."""
    f = f" data-fmt='{fmt}'" if fmt else ''
    return f"<{tag} data-draw='r'{f} data-source='resumo' data-field='{field}' data-row='0' class='dash-skeleton'>—</{tag}>"


def pc(p, field):
    """Campo do calc porPerspectiva. p: fin, cli, pro, apr."""
    return f"<b data-draw='pc' data-source='porPerspectiva' data-field='{field}' data-where='perspectiva={p}'>—</b>"


def L(pt, es, tag='span'):
    return f"<{tag} data-l='pt' lang='pt-BR'>{pt}</{tag}><{tag} data-l='es' lang='es'>{es}</{tag}>"


def ul(pt_items, es_items, tag='ul'):
    a = ''.join(f'<li>{x}</li>' for x in pt_items)
    b = ''.join(f'<li>{x}</li>' for x in es_items)
    return f"<{tag} data-l='pt' lang='pt-BR'>{a}</{tag}>\n<{tag} data-l='es' lang='es'>{b}</{tag}>"


def tile(k, big, lbl_pt, lbl_es, ctx):
    return f"""<div class='up-card up-tile' data-k='{k}' id='tile-{k}'>
<div class='up-big'>{big}</div>
<div class='up-lbl'>{L(lbl_pt, lbl_es)}</div>
<div class='up-ctx'>{ctx}</div>
</div>"""


def head(kpt, kes, h2, note_pt, note_es):
    return f"""<div class='up-sec-head'>
<p class='up-kicker'>{L(kpt, kes)}</p>
{h2}
<p class='up-note'>{L(note_pt, note_es)}</p>
</div>"""


def persp(p, t_pt, t_es, stats, lead_pt, lead_es, rec_pt, rec_es):
    """Cartão de perspectiva. stats: lista de (campo de porPerspectiva, rótulo pt, rótulo es)."""
    st = ''.join(f"<div>{pc(p, f)}<small>{L(a, b)}</small></div>" for f, a, b in stats)
    return f"""<article class='up-card up-pc p-{p}' id='p-{p}'>
<h3>{L(t_pt, t_es)}</h3>
<div class='up-pc-stats'>{st}</div>
<h4>{L('Leitura', 'Lectura')}</h4>
<p data-l='pt' lang='pt-BR'>{lead_pt}</p>
<p data-l='es' lang='es'>{lead_es}</p>
<h4>{L('Recomendações', 'Recomendaciones')}</h4>
{ul(rec_pt, rec_es)}
</article>"""


def q(i, bias_pt, bias_es, qq_pt, qq_es, qt_pt, qt_es):
    """Pergunta de Sistema 2 (armadilha de julgamento, pergunta, evidência/teste)."""
    return f"""<div class='up-card up-q' id='q-{i}'>
<p class='up-qbias'>{L(bias_pt, bias_es)}</p>
<p class='up-qq'>{L(qq_pt, qq_es)}</p>
<p class='up-qt'>{L(qt_pt, qt_es)}</p>
</div>"""


def road(i, t_pt, t_es, pt, es):
    return f"""<div class='up-card' id='r-{i}'>
<h3>{L(t_pt, t_es)}</h3>
{ul(pt, es, 'ol')}
</div>"""


REFS_PADRAO = [
    "Kahneman, D. (2011). <i>Thinking, fast and slow</i>. Farrar, Straus and Giroux.",
    "Kaplan, R. S., &amp; Norton, D. P. (1996). <i>The balanced scorecard: Translating strategy into action</i>. Harvard Business School Press.",
    "Knaflic, C. N. (2015). <i>Storytelling with data: A data visualization guide for business professionals</i>. Wiley.",
]


def _legend_farol(extra):
    itens = [('f-azul', 'Azul (superação)', 'Azul (superación)'), ('f-verde', 'Verde', 'Verde'),
             ('f-amarelo', 'Amarelo', 'Amarillo'), ('f-vermelho', 'Vermelho', 'Rojo'),
             ('f-nao_comparavel', 'Meta zero (não comparável)', 'Meta cero (no comparable)'),
             ('f-sem_farol', 'Valor sem meta (sem farol)', 'Valor sin meta (sin semáforo)')] + extra
    return "<ul class='up-legend'>" + ''.join(f"<li><i class='{c}'></i>{L(a, b)}</li>" for c, a, b in itens) + '</ul>'


def build(C):
    """C: módulo de conteúdo do cliente. Devolve o HTML (files/index.html) com @@CLIENTE@@ e @@INST@@ no lugar dos logos."""
    ano = C.ANO
    out = []
    A = out.append
    A("""<meta name='dash-one-writer'>
<meta name='dash-form' content='freeform'>
<link rel='stylesheet' href='style.css'>
<div class='up' id='painel'>
""")
    A(f"""<header class='up-hero' id='topo'>
<div class='up-hero-top'>
<div class='up-logos'>
<img class='up-logo-bkm' src='@@CLIENTE@@' alt='{C.CLIENTE}'>
<span class='up-logo-sep' aria-hidden='true'></span>
<img class='up-logo-fdc' src='@@INST@@' alt='{getattr(C, "LOGO_INST_ALT", "Instituição")}'>
</div>
<div class='up-lang' role='group' aria-label='Idioma'>
<button type='button' data-lang='pt' aria-pressed='true'>PT</button>
<button type='button' data-lang='es' aria-pressed='false'>ES</button>
</div>
</div>
<p class='up-eyebrow'>{L(f'{C.CLIENTE} · {C.PLANO_PT}', f'{C.CLIENTE} · {C.PLANO_ES}')}</p>
<h1>{L('Painel de <b>desempenho estratégico</b>', 'Panel de <b>desempeño estratégico</b>')}</h1>
<hr class='up-rule'>
<p class='up-sub'>{L('Balanced Scorecard, planos de ação e iniciativas registrados no Stratws', 'Balanced Scorecard, planes de acción e iniciativas registrados en Stratws')}</p>
<p class='up-take' id='mensagem'>
{L(C.MENSAGEM[0], C.MENSAGEM[1])}
</p>
<p class='up-byline'>{L(f'{C.AUTOR} · dados ao vivo do Stratws; análises redigidas em {C.DATA}', f'{C.AUTOR} · datos en vivo de Stratws; análisis redactados el {C.DATA}')}</p>
</header>
""")
    de = L('de', 'de')
    if C.ACUMULADO:
        k = C.ACUMULADO['uid']
        t4 = tile('acum', ac(k), C.ACUMULADO['tile_pt'], C.ACUMULADO['tile_es'],
                  L(C.ACUMULADO['ctx_pt'], C.ACUMULADO['ctx_es']) + ac(k, 'pctMes'))
    else:
        t4 = tile('semdado', r('semDado', tag='span'), 'KPIs sem nenhum registro', 'KPIs sin ningún registro',
                  f"{de} {r('total', tag='span')} KPIs")
    t3 = tile(C.TILE_PERSP['k'], r(C.TILE_PERSP['campo'], tag='span'), C.TILE_PERSP['pt'], C.TILE_PERSP['es'],
              f"{de} {r(C.TILE_PERSP['total'], tag='span')} {L('KPIs da perspectiva', 'KPIs de la perspectiva')}")
    A(f"""<section class='up-sec' id='sistema1'>
<div class='up-band'>{L('Sistema 1 · o que se vê em cinco segundos', 'Sistema 1 · lo que se ve en cinco segundos')}</div>
<div class='up-tiles'>
{tile('cobertura', r('pctCobertura', 'pct', 'span'), 'Cobertura de medição', 'Cobertura de medición', f"{r('comDado', tag='span')} {de} {r('total', tag='span')} {L(f'KPIs com valor em {ano}', f'KPIs con valor en {ano}')}")}
{tile('vermelhos', r('vermelhos', tag='span'), 'KPIs em vermelho', 'KPIs en rojo', f"{L('no último valor apurado, de', 'en el último valor medido, de')} {r('total', tag='span')}")}
{t3}
{t4}
{tile('abertas', r('abertasAtraso', tag='span'), 'Iniciativas abertas com atraso', 'Iniciativas abiertas con atraso', f"{de} {r('abertas', tag='span')} {L('abertas', 'abiertas')}")}
{tile('planos', r('planosSemTarefaAtiva', tag='span'), 'Planos de ação sem tarefa ativa', 'Planes de acción sin tarea activa', f"{de} {r('comPlano', tag='span')} {L('planos', 'planes')}")}
</div>
</section>
""")
    A(f"""<section class='up-sec' id='alertas'>
{head('Fatores críticos de alerta', 'Factores críticos de alerta', '<h2>' + L('O que exige decisão do comitê', 'Lo que exige decisión del comité') + '</h2>',
      'Círculo vermelho: crítico. Losango âmbar: atenção. Quadrado azul: governança do dado. A lista se recalcula a cada abertura do painel.',
      'Círculo rojo: crítico. Rombo ámbar: atención. Cuadrado azul: gobernanza del dato. La lista se recalcula cada vez que se abre el panel.')}
<ul class='up-alerts dash-skeleton' data-draw='alertas' data-source='resumo ind planos tarefas acumulado valores'></ul>
</section>
""")
    n = [0]

    def num():
        n[0] += 1
        return n[0]

    i = num()
    A(f"""<section class='up-sec' id='cobertura'>
{head(f'{i} · Onde está o desempenho', f'{i} · Dónde está el desempeño', "<h2 data-draw='covTitle' data-source='resumo porPerspectiva' class='dash-skeleton'>—</h2>",
      f'Cada barra soma os KPIs da perspectiva (os objetivos estratégicos marcados com * ficam fora). A parte cinza não tem valor real em {ano}; a parte colorida mostra o farol do último valor apurado.',
      f'Cada barra suma los KPIs de la perspectiva (los objetivos estratégicos marcados con * quedan fuera). La parte gris no tiene valor real en {ano}; la parte coloreada muestra el semáforo del último valor medido.')}
<div class='up-card'>
<div class='up-cov dash-skeleton' data-draw='cobertura' data-source='porPerspectiva'></div>
</div>
{_legend_farol([('f-sem_registro', f'Sem registro em {ano}', f'Sin registro en {ano}')])}
</section>
""")
    if C.ACUMULADO:
        i = num()
        A(f"""<section class='up-sec' id='acumulado'>
{head(f'{i} · O mês contra o ano', f'{i} · El mes contra el año', "<h2 data-draw='acTitle' data-source='acumulado' class='dash-skeleton'>—</h2>",
      'Barra: real somado de janeiro ao último lançamento, dividido pela meta somada nos mesmos meses. Losango: percentual do último mês, que é o que o farol do Stratws mostra. Linha vertical: 100% da meta. Só entram indicadores de fluxo em R$.',
      'Barra: real sumado de enero al último registro, dividido por la meta sumada en los mismos meses. Rombo: porcentaje del último mes, que es lo que muestra el semáforo de Stratws. Línea vertical: 100% de la meta. Solo entran indicadores de flujo en R$.')}
<div class='up-card'>
<div class='up-ac dash-skeleton' data-draw='acum' data-source='acumulado'></div>
</div>
<ul class='up-legend'>
<li><i class='f-verde'></i>{L('Acumulado ≥ 100%', 'Acumulado ≥ 100%')}</li>
<li><i class='f-amarelo'></i>{L('90% a 99,9%', '90% a 99,9%')}</li>
<li><i class='f-vermelho'></i>{L('Abaixo de 90%', 'Por debajo de 90%')}</li>
<li><span class='i-mes'></span>{L('Último mês', 'Último mes')}</li>
<li><span class='i-goal'></span>{L('Meta (100%)', 'Meta (100%)')}</li>
</ul>
</section>
""")
    i = num()
    A(f"""<section class='up-sec' id='matriz'>
{head(f'{i} · Mapa mensal dos KPIs', f'{i} · Mapa mensual de los KPIs', "<h2 data-draw='mxTitle' data-source='resumo' class='dash-skeleton'>—</h2>",
      f'Uma linha por KPI e uma coluna por mês de {ano}, agrupadas por perspectiva e pelo código do objetivo. Toque ou passe o cursor sobre um quadrado para ver real, meta e percentual.',
      f'Una fila por KPI y una columna por mes de {ano}, agrupadas por perspectiva y por el código del objetivo. Toque o pase el cursor sobre un cuadrado para ver real, meta y porcentaje.')}
<div class='up-card'>
<div class='up-mx dash-skeleton' data-draw='matriz' data-source='ind valores' aria-label='Matriz mensal / Matriz mensual'></div>
</div>
{_legend_farol([('f-pend', 'Meta definida, sem valor real', 'Meta definida, sin valor real'), ('f-sem_registro', 'Sem registro', 'Sin registro')])}
</section>
""")
    i = num()
    A(f"""<section class='up-sec' id='evolucao'>
{head(f'{i} · Evolução dos KPIs medidos', f'{i} · Evolución de los KPIs medidos', '<h2>' + L('Real contra meta, mês a mês', 'Real contra meta, mes a mes') + '</h2>',
      'Linha contínua: valor real, com o farol em cada ponto. Linha tracejada: meta. Quadrado vazado vermelho: mês com meta e sem valor lançado. Ordem: primeiro os vermelhos.',
      'Línea continua: valor real, con el semáforo en cada punto. Línea punteada: meta. Cuadrado hueco rojo: mes con meta y sin valor cargado. Orden: primero los rojos.')}
<div class='up-sm dash-skeleton' data-draw='evolucao' data-source='ind valores'></div>
</section>
""")
    st = [('s-cp', 'Concluídas no prazo', 'Concluidas en plazo'), ('s-ca', 'Concluídas com atraso', 'Concluidas con atraso'),
          ('s-an', 'Em andamento no prazo', 'En curso en plazo'), ('s-pp', 'Planejadas no prazo', 'Planificadas en plazo'),
          ('s-pa', 'Abertas com atraso', 'Abiertas con atraso'), ('s-de', 'Desativadas', 'Desactivadas')]
    th = [('nome', '', 'Indicador ou objetivo', 'Indicador u objetivo'), ('perspectiva', '', 'Perspectiva', 'Perspectiva'),
          ('ativas', 'num', 'Tarefas ativas', 'Tareas activas'), ('concluidasPrazo', 'num', 'Concluídas no prazo', 'Concluidas en plazo'),
          ('concluidasAtraso', 'num', 'Concluídas com atraso', 'Concluidas con atraso'), ('andamento', 'num', 'Em andamento', 'En curso'),
          ('planejadas', 'num', 'Planejadas (atrasadas)', 'Planificadas (atrasadas)'), ('desativadas', 'num', 'Desativadas', 'Desactivadas'),
          ('pctMedio', '', 'Progresso médio', 'Progreso medio')]
    ths = ''.join(f"<th{(chr(32) + 'class=' + chr(39) + c + chr(39)) if c else ''} data-field='{f}'>{L(a, b)}</th>" for f, c, a, b in th)
    i_pl = num()
    A(f"""<section class='up-sec' id='planos'>
{head(f'{i_pl} · Planos de ação', f'{i_pl} · Planes de acción', "<h2 data-draw='planTitle' data-source='planos' class='dash-skeleton'>—</h2>",
      'Situação das tarefas segundo a regra do Stratws (previsto contra realizado). Progresso médio: média do percentual concluído das tarefas principais ativas. Tarefas desativadas ficam fora das contagens de execução.',
      'Situación de las tareas según la regla de Stratws (previsto contra realizado). Progreso medio: promedio del porcentaje concluido de las tareas principales activas. Las tareas desactivadas quedan fuera de los conteos de ejecución.')}
<div class='up-card'>
<div class='up-stack dash-skeleton' data-draw='tarefasBar' data-source='resumo' role='img' aria-label='Situação das tarefas / Situación de las tareas'></div>
<ul class='up-legend' style='margin-top:10px'>{''.join(f"<li><i class='{c}'></i>{L(a, b)}</li>" for c, a, b in st)}</ul>
</div>
<div class='up-card up-tbl-wrap'>
<table class='up-tbl' data-source='planos' data-row-key='uid'>
<thead><tr>{ths}</tr></thead>
<tbody data-draw='planos'></tbody>
</table>
</div>
</section>
""")
    i = num()
    A(f"""<section class='up-sec' id='iniciativas'>
{head(f'{i} · Iniciativas em execução', f'{i} · Iniciativas en ejecución', "<h2 data-draw='gTitle' data-source='tarefas' class='dash-skeleton'>—</h2>",
      'Tarefas abertas (planejadas ou em andamento), da mais urgente para a menos urgente. A barra vai do início ao fim previstos; a parte cheia é o percentual concluído. Linha laranja: hoje.',
      'Tareas abiertas (planificadas o en curso), de la más urgente a la menos urgente. La barra va del inicio al fin previstos; la parte llena es el porcentaje concluido. Línea naranja: hoy.')}
<div class='up-card'>
<div class='up-gantt dash-skeleton' data-draw='gantt' data-source='tarefas'></div>
</div>
<div class='up-card'>
<h3 class='up-card-title'>{L('Soluções de problemas e iniciativas estratégicas registradas', 'Soluciones de problemas e iniciativas estratégicas registradas')}</h3>
<ul class='up-sols dash-skeleton' data-draw='sols' data-source='solucoes'></ul>
</div>
</section>
""")
    i = num()
    A(f"""<section class='up-sec' id='perspectivas'>
{head(f'{i} · Leitura por perspectiva do BSC', f'{i} · Lectura por perspectiva del BSC', '<h2>' + L('Análises e recomendações', 'Análisis y recomendaciones') + '</h2>',
      f'Os números de cada cartão são calculados ao vivo. Os textos foram redigidos em {C.DATA} a partir dos dados dessa data e devem ser revistos quando os números mudarem.',
      f'Los números de cada tarjeta se calculan en vivo. Los textos fueron redactados el {C.DATA} a partir de los datos de esa fecha y deben revisarse cuando los números cambien.')}
<div class='up-persp'>
{chr(10).join(C.PERSPECTIVAS)}
</div>
</section>
""")
    A(f"""<section class='up-sec' id='sistema2'>
<div class='up-band'>{L('Sistema 2 · o que exige pensar devagar', 'Sistema 2 · lo que exige pensar despacio')}</div>
<div class='up-sec-head'>
<h2>{L('Perguntas para provocar o grupo', 'Preguntas para provocar al grupo')}</h2>
<p class='up-note'>{L('Cada pergunta enfrenta uma armadilha de julgamento descrita por Kahneman (2011). Responda por escrito antes de debater, para que a primeira opinião falada não ancore as demais.', 'Cada pregunta enfrenta una trampa de juicio descrita por Kahneman (2011). Responda por escrito antes de debatir, para que la primera opinión expresada no ancle a las demás.')}</p>
</div>
<div class='up-qs'>
{chr(10).join(C.PERGUNTAS)}
</div>
</section>
""")
    i = num()
    A(f"""<section class='up-sec' id='roteiro'>
<div class='up-sec-head'>
<p class='up-kicker'>{L(f'{i} · Roteiro sugerido', f'{i} · Hoja de ruta sugerida')}</p>
<h2>{L('Próximos 90 dias', 'Próximos 90 días')}</h2>
</div>
<div class='up-road'>
{chr(10).join(C.ROTEIRO)}
</div>
</section>
""")
    refs = ''.join(f'<p>{x}</p>\n' for x in sorted(REFS_PADRAO + list(getattr(C, 'REFS_EXTRA', []))))
    ac_pt = ('<li><b>Acumulado:</b> soma do real dividida pela soma da meta nos meses em que os dois existem. Vale só para indicadores de fluxo em R$; margens percentuais e estoques não são somados.</li>' if C.ACUMULADO else '')
    ac_es = ('<li><b>Acumulado:</b> suma del real dividida por la suma de la meta en los meses en que ambos existen. Vale solo para indicadores de flujo en R$; los márgenes porcentuales y los stocks no se suman.</li>' if C.ACUMULADO else '')
    A(f"""<footer class='up-foot' id='metodo'>
<details>
<summary>{L('Como este painel foi desenhado, definições e mapeamento BSC', 'Cómo se diseñó este panel, definiciones y mapeo BSC')}</summary>
<div class='up-fbody' data-l='pt' lang='pt-BR'>
<p><b>Storytelling with Data (Knaflic, 2015).</b> Cada seção começa por um título que diz a conclusão. A cor fica reservada para o que pede atenção (vermelho e âmbar) e para a superação (azul); o cinza mostra o contexto e a ausência de dado.</p>
<p><b>Rápido e devagar (Kahneman, 2011).</b> A faixa superior foi desenhada para o Sistema 1: sinais lidos em segundos. A comparação mês × acumulado e as perguntas finais exigem o Sistema 2. O desenho tenta reduzir armadilhas descritas pelo autor: concluir apenas com o que está visível, ancorar o julgamento na meta, trocar uma pergunta difícil por outra mais fácil, subestimar prazos e tratar ruído como sinal.</p>
<p><b>Balanced Scorecard (Kaplan &amp; Norton, 1996).</b> {C.MAPEAMENTO[0]}</p>
<ul>
<li><b>KPI e objetivo:</b> registros com * no início do nome são objetivos estratégicos que agregam itens; ficam fora das contagens de cobertura e de farol, e seus planos de ação entram na seção {i_pl}.</li>
<li><b>Mês de referência:</b> último mês cujo prazo de lançamento venceu (dia {C.DIA_FECHAMENTO} do mês seguinte).</li>
{ac_pt}
<li><b>Meta sem valor real:</b> mês até o de referência com meta maior que zero e sem real lançado.</li>
<li><b>Iniciativa com atraso:</b> tarefa com status “atrasada” segundo a regra do Stratws. Tarefas desativadas ficam fora das contagens de execução.</li>
<li><b>Fontes:</b> consultas ao vivo no Stratws (indicadores da unidade gerencial, valores mensais, tarefas dos planos de ação, soluções de problemas e projetos), executadas com o acesso de quem abre o painel.</li>
</ul>
<div class='up-refs'>
<p><b>Referências</b></p>
{refs}</div>
</div>
<div class='up-fbody' data-l='es' lang='es'>
<p><b>Storytelling with Data (Knaflic, 2015).</b> Cada sección empieza por un título que dice la conclusión. El color queda reservado para lo que pide atención (rojo y ámbar) y para la superación (azul); el gris muestra el contexto y la ausencia de datos.</p>
<p><b>Pensar rápido, pensar despacio (Kahneman, 2011).</b> La franja superior fue diseñada para el Sistema 1: señales leídas en segundos. La comparación mes × acumulado y las preguntas finales exigen el Sistema 2. El diseño intenta reducir trampas descritas por el autor: concluir solo con lo visible, anclar el juicio en la meta, cambiar una pregunta difícil por otra más fácil, subestimar plazos y tratar el ruido como señal.</p>
<p><b>Balanced Scorecard (Kaplan &amp; Norton, 1996).</b> {C.MAPEAMENTO[1]}</p>
<ul>
<li><b>KPI y objetivo:</b> los registros con * al inicio del nombre son objetivos estratégicos que agregan ítems; quedan fuera de los conteos de cobertura y de semáforo, y sus planes de acción entran en la sección {i_pl}.</li>
<li><b>Mes de referencia:</b> último mes cuyo plazo de carga venció (día {C.DIA_FECHAMENTO} del mes siguiente).</li>
{ac_es}
<li><b>Meta sin valor real:</b> mes hasta el de referencia con meta mayor que cero y sin real cargado.</li>
<li><b>Iniciativa con atraso:</b> tarea con estado “atrasada” según la regla de Stratws. Las tareas desactivadas quedan fuera de los conteos de ejecución.</li>
<li><b>Fuentes:</b> consultas en vivo en Stratws (indicadores de la unidad gerencial, valores mensuales, tareas de los planes de acción, soluciones de problemas y proyectos), ejecutadas con el acceso de quien abre el panel.</li>
</ul>
<div class='up-refs'>
<p><b>Referencias</b></p>
{refs}</div>
</div>
</details>
</footer>
</div>
<script src='calcs.js'></script>
<script src='draw.js'></script>
""")
    html = ''.join(out)
    return '\n'.join(l.strip() for l in html.split('\n') if l.strip()) + '\n'
