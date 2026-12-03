# Conteúdo do painel da Exemplar Advogados (empresa fictícia, dados sintéticos; exemplo completo). Copie este arquivo para o novo cliente
# e reescreva tudo a partir dos dados dele: nenhuma frase daqui vale para outro cliente.
# Todos os números citados no texto devem usar val(), ac(), r() ou pc() para continuarem vivos.
from bsc_html import U as _U, val, ac, r, pc, persp, q, road

CLIENTE = 'Exemplar Advogados'
PLANO_PT = 'Plano de Gestão 2026'
PLANO_ES = 'Plan de Gestión 2026'
ANO = 2026
DIA_FECHAMENTO = 15
DATA = '03/12/2026'
AUTOR = 'Equipe de estratégia · Sua instituição'
LOGO_INST_ALT = 'Sua instituição'  # texto alternativo do segundo logo (assets/logo-institucional.svg)

# Apelidos de UID usados nos textos (uid = campo Uid de indicator_list)
U = {
    'rob': 'c6be7e42-6688-5391-8f57-12fa5c6ac77f',
    'll': '80d0358e-c371-5d46-a6c4-dcfead068859',
    'emp': '0d655580-7978-5d01-b25c-18dadcfafdd1',
    'custo': '8d6e34c8-eac1-53b8-bfd8-3fad51c9b826',
    'enps': '33ba0965-94c3-5923-9488-0cf3b0f3cfad',
    'turn': '9cbf5ff2-7ccb-53e3-aff2-455c80838f56',
    'anc': '874a6ed6-8c28-58e2-8175-e5703f1fa1d9',
    'nps': 'b2a55773-f1fa-5473-838d-a5781ab51757',
    'base': 'e50a2398-4843-562f-80bb-bd543d43d48a',
    'back': 'b03f9e8a-96c5-57e3-a693-a0484466f588',
}
_U.update(U)

# Cartão 3 do Sistema 1: perspectiva mais crítica. Campos disponíveis no resumo: cliVermelhos/cliTotal, finOk/finTotal.
TILE_PERSP = {'k': 'cli', 'campo': 'cliVermelhos', 'total': 'cliTotal', 'pt': 'Mercado e Clientes em vermelho', 'es': 'Mercado y Clientes en rojo'}

# Seção mês × acumulado. None quando o cliente não tem KPIs de fluxo em R$ (desliga a seção e troca o cartão 4).
ACUMULADO = {'uid': 'rob', 'tile_pt': 'ROB da Exemplar acumulada', 'tile_es': 'ROB de Exemplar acumulado',
             'ctx_pt': 'da meta somada de jan. a out.; no mês: ', 'ctx_es': 'de la meta sumada de ene. a oct.; en el mes: '}

MENSAGEM = (f"O resultado financeiro virou em junho: no último mês apurado, {pc('fin','verdes')} de {pc('fin','total')} KPIs financeiros estão no verde ou no azul. O mercado não acompanhou: {pc('cli','vermelhos')} de {pc('cli','total')} KPIs de Mercado e Clientes estão em vermelho. E o mês isolado esconde o ano: a ROB da Exemplar acumula {ac('rob')} da meta de janeiro a outubro.",
            f"El resultado financiero cambió en junio: en el último mes medido, {pc('fin','verdes')} de {pc('fin','total')} KPIs financieros están en verde o azul. El mercado no acompañó: {pc('cli','vermelhos')} de {pc('cli','total')} KPIs de Mercado y Clientes están en rojo. Y el mes aislado oculta el año: el ROB de Exemplar acumula {ac('rob')} de la meta de enero a octubre.")

MAPEAMENTO = ('As áreas de resultado do Stratws correspondem às perspectivas assim: 1) Perenidade (Sustentabilidade) → Financeira; 2) Mercado e Clientes → Clientes; 3) Processos Internos e Tecnologia → Processos Internos; 4) Patrimônio Humano → Aprendizado e Crescimento.',
              'Las áreas de resultado de Stratws corresponden a las perspectivas así: 1) Perenidade (Sustentabilidade) → Financiera; 2) Mercado e Clientes → Clientes; 3) Processos Internos e Tecnologia → Procesos Internos; 4) Patrimônio Humano → Aprendizaje y Crecimiento.')

REFS_EXTRA = ['Reichheld, F. F. (2003). The one number you need to grow. <i>Harvard Business Review, 81</i>(12), 46–54.']

P = []
P.append(persp('fin', '1) Perenidade · Financeira', '1) Perennidad · Financiera',
    [('total', 'KPIs', 'KPIs'), ('verdes', 'verde ou azul', 'verde o azul'), ('amarelos', 'em amarelo', 'en amarillo')],
    f"De janeiro a maio, quase todos os indicadores financeiros ficaram abaixo da meta; a virada aparece em junho e se sustenta até outubro. Em outubro, a ROB da Exemplar chegou a {val('rob','2026-10','pct')} da meta e o LL da Exemplar a {val('ll','2026-10','pct')}. O acumulado diverge do mês: de janeiro a outubro, a ROB da Exemplar soma {ac('rob')} da meta e o LL da Exemplar {ac('ll')}. Abril explica parte da diferença, com LL de {val('ll','2026-04','real','brl')} e custos e despesas de {val('custo','2026-04','real','pct')} da receita. Entre as áreas, Infraestrutura e Trabalhista superam a meta de margem de contribuição em quase todos os meses. A Empresarial passou a meta pela primeira vez em outubro e acumula {ac('emp')}; a Tributária alterna meses negativos e meses acima da meta.",
    f"De enero a mayo, casi todos los indicadores financieros quedaron por debajo de la meta; el cambio aparece en junio y se sostiene hasta octubre. En octubre, el ROB de Exemplar llegó a {val('rob','2026-10','pct')} de la meta y la utilidad neta (UN) de Exemplar a {val('ll','2026-10','pct')}. El acumulado diverge del mes: de enero a octubre, el ROB de Exemplar suma {ac('rob')} de la meta y la UN de Exemplar {ac('ll')}. Abril explica parte de la diferencia, con UN de {val('ll','2026-04','real','brl')} y costos y gastos de {val('custo','2026-04','real','pct')} del ingreso. Entre las áreas, Infraestructura y Laboral superan la meta de margen de contribución en casi todos los meses. Empresarial superó la meta por primera vez en octubre y acumula {ac('emp')}; Tributaria alterna meses negativos y meses por encima de la meta.",
    ["Levar ao comitê o par mês × acumulado de ROB, LL e margens (seção 2). O farol do Stratws mostra o mês; a meta de 2026 se fecha no acumulado.",
     "Abrir tratativa Fato–Causa–Ação para a margem da Empresarial e para a volatilidade da Tributária; nenhuma das duas tem plano de ação ou solução de problemas.",
     "Registrar a causa do resultado de abril para separar evento pontual (provisão, baixa, rescisão) de tendência.",
     "Definir meta para “ROB da Tributária no Grupo” e revisar “Valor de Backlog da Tributária”, que teve valores só de julho a setembro, de R$ 2,2 milhões a zero. Vale registrar se o indicador mede estoque ou fluxo."],
    ["Llevar al comité el par mes × acumulado de ROB, UN y márgenes (sección 2). El semáforo de Stratws muestra el mes; la meta de 2026 se cierra en el acumulado.",
     "Abrir tratamiento Hecho–Causa–Acción para el margen de Empresarial y para la volatilidad de Tributaria; ninguna de las dos tiene plan de acción ni solución de problemas.",
     "Registrar la causa del resultado de abril para separar evento puntual (provisión, baja, rescisión) de tendencia.",
     "Definir meta para “ROB da Tributária no Grupo” y revisar “Valor de Backlog da Tributária”, que tuvo valores solo de julio a septiembre, de R$ 2,8 millones a cero. Conviene registrar si el indicador mide stock o flujo."]))
P.append(persp('cli', '2) Mercado e Clientes', '2) Mercado y Clientes',
    [('total', 'KPIs', 'KPIs'), ('comDado', 'com registro', 'con registro'), ('vermelhos', 'em vermelho', 'en rojo')],
    f"É a perspectiva com mais vermelhos. Parte deles nasce da troca de meta em agosto: “Nº de novos clientes vindos de indicação” tinha meta de 0 ou 1 até julho e passou a 6; “Nº de novos contratos com clientes da base” passou de 2 para 12. Com a meta baixa, os dois ficaram azuis no primeiro semestre. O real de indicação ficou estável em 4 por mês em agosto e setembro; o de contratos com a base caiu de {val('base','2026-04','real')} em abril para {val('base','2026-09','real')} em setembro, o que indica queda de fato. Nos perfis estratégicos, PLATINA atingiu 5 de 5 em junho e OURO ficou em {val('anc','2026-06','real')} contra {val('anc','2026-06','meta')}. O NPS ficou em {val('nps','2026-06','real')} contra {val('nps','2026-06','meta')}. Cinco KPIs comerciais não receberam valores de outubro, e “Índice de Satisfação do Cliente” não tem nenhum registro.",
    f"Es la perspectiva con más rojos. Parte de ellos nace del cambio de meta en agosto: “Nº de novos clientes vindos de indicação” tenía meta de 0 o 1 hasta julio y pasó a 6; “Nº de novos contratos com clientes da base” pasó de 2 a 12. Con la meta baja, los dos quedaron en azul en el primer semestre. El real de referidos se mantuvo en 4 por mes en agosto y septiembre; el de contratos con la base cayó de {val('base','2026-04','real')} en abril a {val('base','2026-09','real')} en septiembre, lo que indica una caída de hecho. En los perfiles estratégicos, PLATINA alcanzó 5 de 5 en junio y OURO quedó en {val('anc','2026-06','real')} frente a {val('anc','2026-06','meta')}. El NPS quedó en {val('nps','2026-06','real')} frente a {val('nps','2026-06','meta')}. Cinco KPIs comerciales no recibieron valores de octubre, y “Índice de Satisfação do Cliente” no tiene ningún registro.",
    ["Registrar na ficha do indicador o motivo da troca de meta de agosto e se a nova meta é mensal ou acumulada. Sem esse registro, o comitê lê como queda de desempenho o que é mudança de meta.",
     "Lançar outubro e novembro dos KPIs comerciais (Recuperação Tributária, Planejamento Sucessório, indicação, contratos com a base, sustentações) antes da reunião de dezembro.",
     "Criar tarefas no plano de “Valor contratado em projetos de Planejamento Sucessório”, hoje vazio, e ligá-las ao funil do Pipedrive montado no plano do PI2.",
     "Definir fórmula e periodicidade do “Índice de Satisfação do Cliente” ou consolidá-lo com o NPS, para não manter dois indicadores do mesmo construto (Reichheld, 2003)."],
    ["Registrar en la ficha del indicador el motivo del cambio de meta de agosto y si la nueva meta es mensual o acumulada. Sin ese registro, el comité lee como caída de desempeño lo que es cambio de meta.",
     "Cargar octubre y noviembre de los KPIs comerciales (Recuperación Tributaria, Planificación Sucesoria, referidos, contratos con la base, sustentaciones) antes de la reunión de diciembre.",
     "Crear tareas en el plan de “Valor contratado em projetos de Planejamento Sucessório”, hoy vacío, y vincularlas al embudo de Pipedrive armado en el plan del PI2.",
     "Definir fórmula y periodicidad del “Índice de Satisfação do Cliente” o consolidarlo con el NPS, para no mantener dos indicadores del mismo constructo (Reichheld, 2003)."]))
P.append(persp('pro', '3) Processos Internos e Tecnologia', '3) Procesos Internos y Tecnología',
    [('total', 'KPIs', 'KPIs'), ('comDado', 'com registro', 'con registro'), ('comPlano', 'com plano de ação', 'con plan de acción')],
    f"Os dois KPIs de eficiência estão azuis. Custos e despesas sobre a receita ficaram em {val('custo','2026-10','real','pct')} em outubro, abaixo do teto de 100% (quanto menor, melhor), e o EBITDA do Grupo por pessoa superou a meta em quatro de seis meses. A transformação digital (PI1) não tem nenhum valor lançado: processos críticos digitalizados e projetos de inovação implantados seguem vazios. O plano do PI2 concentra toda a execução registrada da Exemplar: 26 tarefas, das quais 15 concluídas no prazo (contratação e parametrização do CRM, funil de vendas, formulários, migração da base). A “Taxa de conversão”, que deveria mostrar o efeito desse trabalho, oscilou entre 33% e 93% de abril a setembro e não tem meta, logo não gera farol.",
    f"Los dos KPIs de eficiencia están en azul. Costos y gastos sobre el ingreso quedaron en {val('custo','2026-10','real','pct')} en octubre, por debajo del techo de 100% (cuanto menor, mejor), y el EBITDA del Grupo por persona superó la meta en cuatro de seis meses. La transformación digital (PI1) no tiene ningún valor cargado: procesos críticos digitalizados y proyectos de innovación implantados siguen vacíos. El plan del PI2 concentra toda la ejecución registrada de Exemplar: 26 tareas, de las cuales 15 concluidas en plazo (contratación y parametrización del CRM, embudo de ventas, formularios, migración de la base). La “Taxa de conversão”, que debería mostrar el efecto de ese trabajo, osciló entre 33% y 93% de abril a septiembre y no tiene meta, por lo que no genera semáforo.",
    ["Fixar meta para a taxa de conversão a partir da série de abril a setembro e definir o denominador (propostas enviadas ou oportunidades abertas no CRM).",
     "Escrever a hipótese causal do PI2: quais tarefas devem mover a conversão, em quantos pontos e até quando. A infraestrutura comercial está pronta; falta medir o efeito.",
     "Repactuar primeiro “Plano de Marketing Exemplar” (10%, prazo em novembro) e “Implementar o processo de onboarding” (30%, prazo em setembro); depois, as demais tarefas abertas em atraso.",
     "Lançar a linha de base do PI1 ou reprogramar os dois indicadores para 2027, com registro da decisão."],
    ["Fijar meta para la tasa de conversión a partir de la serie de abril a septiembre y definir el denominador (propuestas enviadas u oportunidades abiertas en el CRM).",
     "Escribir la hipótesis causal del PI2: qué tareas deben mover la conversión, en cuántos puntos y hasta cuándo. La infraestructura comercial está lista; falta medir el efecto.",
     "Renegociar primero “Plano de Marketing Exemplar” (10%, plazo en noviembre) e “Implementar o processo de onboarding” (30%, plazo en septiembre); después, las demás tareas abiertas con atraso.",
     "Cargar la línea base del PI1 o reprogramar los dos indicadores para 2027, con registro de la decisión."]))
P.append(persp('apr', '4) Patrimônio Humano', '4) Patrimonio Humano',
    [('total', 'KPIs', 'KPIs'), ('comDado', 'com registro', 'con registro'), ('vermelhos', 'em vermelho', 'en rojo')],
    f"Os dois KPIs medidos estão vermelhos. O eNPS subiu de {val('enps','2026-06','real')} em junho para {val('enps','2026-12','real')} em dezembro e segue abaixo da meta de {val('enps','2026-12','meta')}. O turnover de talentos ficou em {val('turn','2026-06','real','pct')} no primeiro semestre, acima do teto de {val('turn','2026-06','meta','pct')}. “Percentual das pessoas em posição de liderança capacitadas”, de medição anual, não tem valor. É a única perspectiva com solução de problemas registrada: a 6/2026, “Criação da Política de Apoio ao Desenvolvimento de Pessoas e Plano de Ação”, pelo método FCAR, aberta em agosto e com prazo em 31/12/2026. Os planos de ação dos objetivos PH1 e PH2 não têm tarefas.",
    f"Los dos KPIs medidos están en rojo. El eNPS subió de {val('enps','2026-06','real')} en junio a {val('enps','2026-12','real')} en diciembre y sigue por debajo de la meta de {val('enps','2026-12','meta')}. La rotación de talentos quedó en {val('turn','2026-06','real','pct')} en el primer semestre, por encima del techo de {val('turn','2026-06','meta','pct')}. “Percentual das pessoas em posição de liderança capacitadas”, de medición anual, no tiene valor. Es la única perspectiva con solución de problemas registrada: la 6/2026, “Criação da Política de Apoio ao Desenvolvimento de Pessoas e Plano de Ação”, por el método FCAR, abierta en agosto y con plazo el 31/12/2026. Los planes de acción de los objetivos PH1 y PH2 no tienen tareas.",
    ["Desdobrar a solução 6/2026 em tarefas com prazo e responsável no plano do PH1 antes do vencimento em 31/12.",
     "Lançar o turnover de dezembro e registrar na ficha do indicador quem conta como “talento”.",
     "Abrir o resultado do eNPS por área: saber onde ele subiu de junho a dezembro orienta o plano de cultura do PH2, hoje vazio. A escala do eNPS vai de −100 a +100 (Reichheld, 2003).",
     "Medir a capacitação da liderança em dezembro; o indicador é anual e a política nova vence no mesmo mês."],
    ["Desdoblar la solución 6/2026 en tareas con plazo y responsable en el plan del PH1 antes del vencimiento el 31/12.",
     "Cargar la rotación de diciembre y registrar en la ficha del indicador quién cuenta como “talento”.",
     "Abrir el resultado del eNPS por área: saber dónde subió de junio a diciembre orienta el plan de cultura del PH2, hoy vacío. La escala del eNPS va de −100 a +100 (Reichheld, 2003).",
     "Medir la capacitación del liderazgo en diciembre; el indicador es anual y la política nueva vence en el mismo mes."]))
PERSPECTIVAS = P

Q = []
Q.append(q('ano', 'O que se vê é tudo o que há', 'Lo que se ve es todo lo que hay',
    f"A MC da Empresarial ficou em {ac('emp','pctMes')} da meta no último mês. O que o comitê decidiria se olhasse só esse número?",
    f"El MC de Empresarial quedó en {ac('emp','pctMes')} de la meta en el último mes. ¿Qué decidiría el comité si mirara solo ese número?",
    f"<b>Evidência:</b> no acumulado de janeiro a outubro, a mesma margem está em {ac('emp')}. <b>Teste:</b> nenhum indicador financeiro é discutido sem o par mês × acumulado da seção 2.",
    f"<b>Evidencia:</b> en el acumulado de enero a octubre, el mismo margen está en {ac('emp')}. <b>Prueba:</b> ningún indicador financiero se discute sin el par mes × acumulado de la sección 2."))
Q.append(q('regua', 'Ancoragem', 'Anclaje',
    "O vermelho de “clientes vindos de indicação” e de “contratos com a base” mede queda de desempenho ou mudança de meta?",
    "¿El rojo de “clientes por referidos” y de “contratos con la base” mide caída de desempeño o cambio de meta?",
    "<b>Evidência:</b> em agosto, a meta de contratos foi multiplicada por 6 e a de indicação passou de 0 ou 1 para 6; o real de indicação ficou estável e o de contratos caiu. <b>Teste:</b> comparar o real de agosto a novembro com a média do primeiro semestre, sem olhar a meta, e só depois discutir o farol.",
    "<b>Evidencia:</b> en agosto, la meta de contratos se multiplicó por 6 y la de referidos pasó de 0 o 1 a 6; el real de referidos se mantuvo y el de contratos cayó. <b>Prueba:</b> comparar el real de agosto a noviembre con el promedio del primer semestre, sin mirar la meta, y solo después discutir el semáforo."))
Q.append(q('subst', 'Substituição da pergunta', 'Sustitución de la pregunta',
    "Implantar o CRM é o mesmo que vender mais?",
    "¿Implantar el CRM es lo mismo que vender más?",
    f"<b>Evidência:</b> os planos de ação registram {r('concluidasPrazo',tag='span')} tarefas concluídas no prazo, todas no PI2; a taxa de conversão não tem meta e os contratos com a base caíram de abril a setembro. <b>Teste:</b> escrever a hipótese “se a tarefa X terminar, o indicador Y vai de A para B até a data D” e conferir na data.",
    f"<b>Evidencia:</b> los planes de acción registran {r('concluidasPrazo',tag='span')} tareas concluidas en plazo, todas en el PI2; la tasa de conversión no tiene meta y los contratos con la base cayeron de abril a septiembre. <b>Prueba:</b> escribir la hipótesis “si la tarea X termina, el indicador Y pasa de A a B hasta la fecha D” y verificar en esa fecha."))
Q.append(q('plan', 'Falácia do planejamento', 'Falacia de la planificación',
    f"{r('abertasAtraso',tag='span')} de {r('abertas',tag='span')} tarefas abertas estão atrasadas. Os prazos de 2027 serão estimados da mesma forma?",
    f"{r('abertasAtraso',tag='span')} de {r('abertas',tag='span')} tareas abiertas están atrasadas. ¿Los plazos de 2027 se estimarán de la misma forma?",
    "<b>Teste:</b> usar o atraso observado em 2026 como taxa base (visão externa) e recalcular os marcos do onboarding de clientes, do plano de marketing e do saneamento de contratos antes de aprová-los.",
    "<b>Prueba:</b> usar el atraso observado en 2026 como tasa base (visión externa) y recalcular los hitos del onboarding de clientes, del plan de marketing y del saneamiento de contratos antes de aprobarlos."))
Q.append(q('ruido', 'Lei dos pequenos números', 'Ley de los pequeños números',
    "Um mês azul na Tributária é sinal ou ruído?",
    "¿Un mes azul en Tributaria es señal o ruido?",
    "<b>Evidência:</b> a MC da Tributária foi de −26 mil em setembro a 23 mil em outubro, depois de 119 mil em junho. <b>Teste:</b> decidir sobre áreas voláteis pela média móvel de três meses ou pelo acumulado; Kahneman (2011, caps. 10 e 17) mostra que resultados extremos tendem a regredir à média.",
    "<b>Evidencia:</b> el MC de Tributaria fue de −26 mil en septiembre a 23 mil en octubre, después de 119 mil en junio. <b>Prueba:</b> decidir sobre áreas volátiles por el promedio móvil de tres meses o por el acumulado; Kahneman (2011, caps. 10 y 17) muestra que los resultados extremos tienden a regresar a la media."))
Q.append(q('premortem', 'Pré-mortem', 'Pre-mortem',
    "Imagine dezembro de 2027: a Exemplar não cresceu nos clientes OURO e PLATINA. O que deu errado?",
    "Imagine diciembre de 2027: Exemplar no creció en clientes OURO y PLATINA. ¿Qué salió mal?",
    "<b>Teste:</b> cada sócio escreve em cinco minutos as causas prováveis do fracasso; o grupo transforma as três mais citadas em tarefas e riscos do plano do MC1. Kahneman (2011) apresenta a técnica, proposta por Gary Klein.",
    "<b>Prueba:</b> cada socio escribe en cinco minutos las causas probables del fracaso; el grupo convierte las tres más citadas en tareas y riesgos del plan del MC1. Kahneman (2011) presenta la técnica, propuesta por Gary Klein."))
PERGUNTAS = Q

ROTEIRO = [
road('30', 'Dias 1 a 30 · fechar o ano com dado', 'Días 1 a 30 · cerrar el año con datos',
      ['Lançar outubro e novembro dos KPIs comerciais e de backlog, e dezembro do turnover e da capacitação da liderança.', 'Registrar o motivo das trocas de meta de agosto e definir meta para a taxa de conversão e para a ROB da Tributária no Grupo.', 'Apresentar ao comitê de dezembro o acumulado de ROB, LL e margens ao lado do farol do mês.'],
      ['Cargar octubre y noviembre de los KPIs comerciales y de backlog, y diciembre de la rotación y de la capacitación del liderazgo.', 'Registrar el motivo de los cambios de meta de agosto y definir meta para la tasa de conversión y para el ROB de Tributaria en el Grupo.', 'Presentar al comité de diciembre el acumulado de ROB, UN y márgenes junto al semáforo del mes.']),
road('60', 'Dias 31 a 60 · ligar ação e resultado', 'Días 31 a 60 · vincular acción y resultado',
      ['Criar tarefas nos cinco planos de ação vazios, a começar por Planejamento Sucessório, PH1 e PH2.', 'Desdobrar a solução 6/2026 em tarefas e abrir tratativas FCA para a margem da Empresarial e da Tributária.', 'Repactuar as tarefas atrasadas do PI2 e redistribuir responsabilidades para reduzir a dependência de uma pessoa.'],
      ['Crear tareas en los cinco planes de acción vacíos, empezando por Planificación Sucesoria, PH1 y PH2.', 'Desdoblar la solución 6/2026 en tareas y abrir tratamientos FCA para el margen de Empresarial y de Tributaria.', 'Renegociar las tareas atrasadas del PI2 y redistribuir responsabilidades para reducir la dependencia de una persona.']),
road('90', 'Dias 61 a 90 · decidir com ritual', 'Días 61 a 90 · decidir con ritual',
      ['Instalar a reunião mensal de análise crítica com este painel: cinco minutos de Sistema 1 (sinais) e o restante em Sistema 2 (perguntas).', 'Fazer o pré-mortem dos perfis estratégicos de clientes (MC1) para o plano de 2027.', 'Lançar a linha de base do PI1 ou reprogramar a transformação digital para 2027, com a decisão registrada.'],
      ['Instalar la reunión mensual de análisis crítico con este panel: cinco minutos de Sistema 1 (señales) y el resto en Sistema 2 (preguntas).', 'Hacer el pre-mortem de los perfiles estratégicos de clientes (MC1) para el plan de 2027.', 'Cargar la línea base del PI1 o reprogramar la transformación digital para 2027, con la decisión registrada.']),
]
