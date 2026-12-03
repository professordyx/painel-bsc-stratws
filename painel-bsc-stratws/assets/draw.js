/* Desenhos do painel. Os textos fixos estão no HTML nas duas línguas; aqui só o que os dados decidem.
   Todo conteúdo vindo dos dados entra por textContent (função h), nunca como HTML. */
(function () {
  const B = (v) => ({b: v});
  const T = {
    pt: {
      persp: {fin: 'Perenidade (Financeira)', cli: 'Mercado e Clientes', pro: 'Processos Internos e Tecnologia', apr: 'Patrimônio Humano'},
      farol: {verde: 'Verde', azul: 'Azul (superação)', amarelo: 'Amarelo', vermelho: 'Vermelho', nao_comparavel: 'Meta zero (não comparável)', sem_farol: 'Sem meta, sem farol', sem_registro: 'Sem registro', pend: 'Meta sem valor real'},
      meses: ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'],
      mesesLong: ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'],
      real: 'real', meta: 'meta', daMeta: 'da meta', semValor: 'sem valor', nenhuma: 'nenhuma',
      covTitle: (c) => `${c.com} de ${c.total} KPIs têm valor em ${ANO}. ${c.best} concentra os faróis verdes e azuis; ${c.worst} concentra os vermelhos.`,
      mxTitle: (c) => `${c.com} KPIs mostram valores em ${ANO}; ${c.sem} seguem vazios o ano inteiro.`,
      acTitle: (c) => `No último mês, ${c.mes} de ${c.n} indicadores de receita e margem ficaram na meta; no acumulado do ano, ${c.ac}.`,
      acRow: (x) => [`acumulado ${x.ac}`, `último mês (${x.mes}): ${x.pm}`],
      evoMeta: (u) => (u.real === null ? `Sem valor real; meta de ${u.meta} em ${u.mes}` : `Último: ${u.real}${u.pct !== null ? ` (${u.pct} da meta)` : ''} em ${u.mes}`),
      planTitle: (c) => `${c.com} de ${c.total} planos de ação ${c.com === '1' ? 'tem' : 'têm'} tarefas ativas. ${c.sem} planos não têm nenhuma tarefa em execução.`,
      gTitle: (c) => `${c.abertas} iniciativas abertas: ${c.atraso} com atraso e ${c.prox} vencendo nos próximos 30 dias.`,
      atrasada: 'com atraso', abrir: 'Abrir no Stratws', vence: 'vence', hoje: 'hoje',
      st: {cp: 'Concluídas no prazo', ca: 'Concluídas com atraso', an: 'Em andamento', pp: 'Planejadas no prazo', pa: 'Abertas com atraso', de: 'Desativadas'},
      erro: 'Não foi possível carregar estes dados.',
      vazio: 'Nenhum indicador com valores registrados.',
      sem: 'Sem tarefas ativas',
      sol: (x) => `${x.responsavel || '—'} · ${x.metodo || '—'} · ${x.classificacao || ''} · aberta em ${x.abertura || '—'} · prazo ${x.prazo || '—'} · ${x.conclusao ? 'concluída em ' + x.conclusao : 'em aberto'}`,
      solVazio: 'Nenhuma solução de problemas registrada no plano.',
      alerts: {
        verm: (n, nomes) => [[B(n), ' KPIs com o último valor apurado em vermelho'], `Do menor para o maior percentual da meta: ${nomes}.`],
        ilusao: (n, nomes, mes) => [[B(n), ` indicadores de receita e margem com o mês (${mes}) acima de 90% da meta e o acumulado abaixo de 90%`], `Último mês / acumulado: ${nomes}. O farol do Stratws mostra o mês e não o ano.`],
        regua: (x) => [[`${x.nome}: meta passou de ${x.de} para ${x.para} em ${x.mes}`], 'O vermelho posterior reflete, ao menos em parte, a mudança de meta. Registre o motivo na ficha do indicador.'],
        pend: (n, meses, nomes) => [[B(n), ' KPIs somam ', B(meses), ' meses com meta e sem valor real'], `A meta existe no sistema, mas o resultado não foi lançado até o mês de referência. Meses por KPI: ${nomes}.`],
        planos: (r, nomes) => [[B(r.planosSemTarefaAtiva), ' de ', B(r.comPlano), ' planos de ação sem nenhuma tarefa ativa'], `Planos vazios: ${nomes}.`],
        abertas: (r, nomes) => [[B(r.abertasAtraso), ' de ', B(r.abertas), ' iniciativas abertas estão com atraso'], nomes],
        resp: (r) => [[B(r.pctTopResp), ' das tarefas ativas estão com uma única pessoa'], `${r.topResp} responde por ${r.topRespN} de ${r.ativas} tarefas ativas. Há risco de gargalo e de dependência de pessoa-chave.`],
        semreg: (n, nomes) => [[B(n), ` ${n > 1 ? 'KPIs' : 'KPI'} sem nenhum valor em ${ANO}`], nomes],
        semmeta: (nomes) => [['KPIs com valor real e sem meta'], `${nomes}. Sem meta, o Stratws não calcula farol, e o indicador não entra na leitura de desempenho.`],
        trat: (r) => [[`${r.solucoes} ${r.solucoes === 1 ? 'solução de problemas registrada' : 'soluções de problemas registradas'} para ${r.vermelhos} KPIs em vermelho`], 'Os demais desvios não têm tratativa formal (Fato–Causa–Ação) registrada no Stratws.']
      }
    },
    es: {
      persp: {fin: 'Perennidad (Financiera)', cli: 'Mercado y Clientes', pro: 'Procesos Internos y Tecnología', apr: 'Patrimonio Humano'},
      farol: {verde: 'Verde', azul: 'Azul (superación)', amarelo: 'Amarillo', vermelho: 'Rojo', nao_comparavel: 'Meta cero (no comparable)', sem_farol: 'Sin meta, sin semáforo', sem_registro: 'Sin registro', pend: 'Meta sin valor real'},
      meses: ['E', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'],
      mesesLong: ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'],
      real: 'real', meta: 'meta', daMeta: 'de la meta', semValor: 'sin valor', nenhuma: 'ninguna',
      covTitle: (c) => `${c.com} de ${c.total} KPIs tienen valor en ${ANO}. ${c.best} concentra los semáforos verdes y azules; ${c.worst} concentra los rojos.`,
      mxTitle: (c) => `${c.com} KPIs muestran valores en ${ANO}; ${c.sem} siguen vacíos todo el año.`,
      acTitle: (c) => `En el último mes, ${c.mes} de ${c.n} indicadores de ingresos y margen quedaron en la meta; en el acumulado del año, ${c.ac}.`,
      acRow: (x) => [`acumulado ${x.ac}`, `último mes (${x.mes}): ${x.pm}`],
      evoMeta: (u) => (u.real === null ? `Sin valor real; meta de ${u.meta} en ${u.mes}` : `Último: ${u.real}${u.pct !== null ? ` (${u.pct} de la meta)` : ''} en ${u.mes}`),
      planTitle: (c) => `${c.com} de ${c.total} planes de acción ${c.com === '1' ? 'tiene' : 'tienen'} tareas activas. ${c.sem} planes no tienen ninguna tarea en ejecución.`,
      gTitle: (c) => `${c.abertas} iniciativas abiertas: ${c.atraso} con atraso y ${c.prox} con vencimiento en los próximos 30 días.`,
      atrasada: 'con atraso', abrir: 'Abrir en Stratws', vence: 'vence', hoje: 'hoy',
      st: {cp: 'Concluidas en plazo', ca: 'Concluidas con atraso', an: 'En curso', pp: 'Planificadas en plazo', pa: 'Abiertas con atraso', de: 'Desactivadas'},
      erro: 'No fue posible cargar estos datos.',
      vazio: 'Ningún indicador con valores registrados.',
      sem: 'Sin tareas activas',
      sol: (x) => `${x.responsavel || '—'} · ${x.metodo || '—'} · ${x.classificacao || ''} · abierta el ${x.abertura || '—'} · plazo ${x.prazo || '—'} · ${x.conclusao ? 'concluida el ' + x.conclusao : 'abierta'}`,
      solVazio: 'Ninguna solución de problemas registrada en el plan.',
      alerts: {
        verm: (n, nomes) => [[B(n), ' KPIs con el último valor medido en rojo'], `Del menor al mayor porcentaje de la meta: ${nomes}.`],
        ilusao: (n, nomes, mes) => [[B(n), ` indicadores de ingresos y margen con el mes (${mes}) por encima del 90% de la meta y el acumulado por debajo del 90%`], `Último mes / acumulado: ${nomes}. El semáforo de Stratws muestra el mes y no el año.`],
        regua: (x) => [[`${x.nome}: la meta pasó de ${x.de} a ${x.para} en ${x.mes}`], 'El rojo posterior refleja, al menos en parte, el cambio de meta. Registre el motivo en la ficha del indicador.'],
        pend: (n, meses, nomes) => [[B(n), ' KPIs suman ', B(meses), ' meses con meta y sin valor real'], `La meta existe en el sistema, pero el resultado no fue cargado hasta el mes de referencia. Meses por KPI: ${nomes}.`],
        planos: (r, nomes) => [[B(r.planosSemTarefaAtiva), ' de ', B(r.comPlano), ' planes de acción sin ninguna tarea activa'], `Planes vacíos: ${nomes}.`],
        abertas: (r, nomes) => [[B(r.abertasAtraso), ' de ', B(r.abertas), ' iniciativas abiertas están con atraso'], nomes],
        resp: (r) => [[B(r.pctTopResp), ' de las tareas activas están a cargo de una sola persona'], `${r.topResp} responde por ${r.topRespN} de ${r.ativas} tareas activas. Hay riesgo de cuello de botella y de dependencia de persona clave.`],
        semreg: (n, nomes) => [[B(n), ` ${n > 1 ? 'KPIs' : 'KPI'} sin ningún valor en ${ANO}`], nomes],
        semmeta: (nomes) => [['KPIs con valor real y sin meta'], `${nomes}. Sin meta, Stratws no calcula el semáforo y el indicador no entra en la lectura de desempeño.`],
        trat: (r) => [[`${r.solucoes} ${r.solucoes === 1 ? 'solución de problemas registrada' : 'soluciones de problemas registradas'} para ${r.vermelhos} KPIs en rojo`], 'Los demás desvíos no tienen tratamiento formal (Hecho–Causa–Acción) registrado en Stratws.']
      }
    }
  };

  const L = () => (dash.params().lang === 'es' ? 'es' : 'pt');
  const loc = () => (L() === 'es' ? 'es-PY' : 'pt-BR');
  const nf = (v, d = 2) => (v === null || v === undefined || v === '' || isNaN(Number(v)) ? '—' : Number(v).toLocaleString(loc(), {maximumFractionDigits: d}));
  const pf = (v, d = 0) => (v === null || v === undefined || v === '' || isNaN(Number(v)) ? '—' : Number(v).toLocaleString(loc(), {maximumFractionDigits: d}) + '%');
  const brl = (v) => (v === null || v === undefined || v === '' || isNaN(Number(v)) ? '—' : (Number(v) < 0 ? '−' : '') + 'R$ ' + Math.abs(Number(v)).toLocaleString(loc(), Math.abs(Number(v)) >= 10000 ? {notation: 'compact', maximumFractionDigits: 2} : {maximumFractionDigits: 0}));
  const fu = (v, u) => (u === 'R$' ? brl(v) : u === '%' ? pf(v, 1) : nf(v, 1));
  const mesTxt = (m) => { if (!m) return '—'; const [y, mm] = m.split('-').map(Number); return `${T[L()].mesesLong[mm - 1]}/${String(y).slice(2)}`; };
  const farolVar = {verde: 'var(--up-ok)', azul: 'var(--up-azul)', amarelo: 'var(--up-warn)', vermelho: 'var(--up-bad)', nao_comparavel: 'var(--up-ok)', sem_farol: 'var(--up-navy)', sem_registro: 'var(--up-none-strong)'};
  const colorMap = {Verde: 'verde', Azul: 'azul', Amarelo: 'amarelo', Vermelho: 'vermelho'};
  const today = new Date();
  const temV = (x) => x !== null && x !== undefined && x !== '';
  const ANO = ((window.BSC_CFG || {}).ano) || today.getUTCFullYear();

  /* h(tag, atributos, filhos): cria elementos sem HTML em texto */
  function h(tag, attrs, kids) {
    const el = document.createElement(tag);
    if (attrs) Object.entries(attrs).forEach(([k, v]) => {
      if (v === null || v === undefined || v === false) return;
      if (k === 'class') el.className = v;
      else if (k === 'style') Object.assign(el.style, v);
      else if (k === 'text') el.textContent = v;
      else el.setAttribute(k, v);
    });
    (Array.isArray(kids) ? kids : kids === undefined ? [] : [kids]).forEach((c) => {
      if (c === null || c === undefined || c === false) return;
      if (typeof c === 'object' && c.nodeType) el.appendChild(c);
      else if (typeof c === 'object' && 'b' in c) el.appendChild(h('b', {text: String(c.b)}));
      else el.appendChild(document.createTextNode(String(c)));
    });
    return el;
  }
  const wh = (el) => { const o = {}; String(el.dataset.where || '').split('&').forEach((kv) => { const i = kv.indexOf('='); if (i > 0) o[kv.slice(0, i)] = decodeURIComponent(kv.slice(i + 1)); }); return o; };
  const done = (el, st) => { if (st !== 'loading') el.classList.remove('dash-skeleton'); };
  const errMsg = (el) => { el.replaceChildren(h('p', {class: 'up-err', text: T[L()].erro})); };
  const statusOf = (...ds) => (ds.some((d) => d.status === 'loading') ? 'loading' : ds.some((d) => d.status === 'error') ? 'error' : ds.every((d) => d.status === 'ok') ? 'ok' : ds.find((d) => d.status !== 'ok').status);
  window.UPX = {T, L, nf, pf, brl, fu, mesTxt, h};

  function tipFor(host) {
    let tip = host.querySelector(':scope > .up-tip');
    if (!tip) { tip = h('div', {class: 'up-tip'}); tip.hidden = true; host.appendChild(tip); }
    return {
      show(ev, title, lines) {
        tip.replaceChildren(h('div', {class: 'tt', text: title}), ...lines.filter(Boolean).map((l) => h('div', {class: 'tm', text: l})));
        tip.hidden = false;
        const hb = host.getBoundingClientRect();
        const x = ev.clientX - hb.left, y = ev.clientY - hb.top;
        const w = tip.offsetWidth, hh = tip.offsetHeight;
        tip.style.left = Math.max(4, Math.min(hb.width - w - 4, x + 12)) + 'px';
        tip.style.top = Math.max(4, y - hh - 10) + 'px';
      },
      hide() { tip.hidden = true; }
    };
  }

  /* Idioma: classe no contêiner e estado dos botões */
  dash.onData(() => {
    const l = L();
    document.querySelectorAll('.up').forEach((r) => r.classList.toggle('up-es', l === 'es'));
    document.querySelectorAll('.up-lang button').forEach((b) => {
      b.setAttribute('aria-pressed', String(b.dataset.lang === l));
      if (!b._upBound) { b._upBound = true; b.addEventListener('click', () => dash.setParams({lang: b.dataset.lang})); }
    });
  });

  /* Classe de alerta nos cartões do Sistema 1 */
  dash.onData(() => {
    const d = dash.data('resumo'), A = dash.data('acumulado');
    if (d.status !== 'ok' || !d.data || !d.data[0]) return;
    const r = d.data[0];
    const rob = A.status === 'ok' ? (A.data || []).find((x) => new RegExp((window.BSC_CFG || {}).receitaPrincipal || '^$').test(x.nome)) : null;
    const lvl = {
      cobertura: r.pctCobertura < 60 ? 'is-bad' : r.pctCobertura < 90 ? 'is-warn' : 'is-ok',
      semdado: r.semDado > 0 ? 'is-bad' : 'is-ok',
      vermelhos: r.vermelhos > 0 ? 'is-bad' : 'is-ok',
      cli: r.cliVermelhos > r.cliTotal / 2 ? 'is-bad' : r.cliVermelhos > 0 ? 'is-warn' : 'is-ok',
      acum: !rob || rob.pctAc === null ? null : rob.pctAc < 90 ? 'is-bad' : rob.pctAc < 100 ? 'is-warn' : 'is-ok',
      abertas: r.abertasAtraso > 0 ? 'is-bad' : 'is-ok',
      planos: r.planosSemTarefaAtiva > 0 ? 'is-bad' : 'is-ok'
    };
    document.querySelectorAll('.up-tile[data-k]').forEach((t) => {
      t.classList.remove('is-bad', 'is-warn', 'is-ok');
      if (lvl[t.dataset.k]) t.classList.add(lvl[t.dataset.k]);
    });
  });

  /* Números do resumo */
  dash.draw('r', (el) => {
    const d = dash.data('resumo');
    done(el, d.status);
    if (d.status !== 'ok' || !d.data || !d.data[0]) { el.textContent = '—'; return; }
    const v = d.data[0][el.dataset.field];
    el.textContent = el.dataset.fmt === 'pct' ? pf(v, 1) : typeof v === 'number' ? nf(v, 1) : (v || '—');
  });

  /* Números por perspectiva */
  dash.draw('pc', (el) => {
    const d = dash.data('porPerspectiva');
    done(el, d.status);
    const p = wh(el).perspectiva;
    const row = d.status === 'ok' ? (d.data || []).find((r) => r.perspectiva === p) : null;
    if (!row) { el.textContent = '—'; return; }
    const v = row[el.dataset.field];
    el.textContent = el.dataset.fmt === 'pct' ? pf(v, 1) : nf(v, 1);
  });

  /* Valores citados nas análises */
  dash.draw('val', (el) => {
    const d = dash.data('valores');
    done(el, d.status);
    const w = wh(el);
    const row = d.status === 'ok' ? (d.data || []).find((r) => r.uid === w.uid && r.mes === w.mes && r.tipo === 'Apurado') : null;
    if (!row) { el.textContent = '—'; return; }
    const v = row[el.dataset.field];
    const f = el.dataset.fmt;
    el.textContent = f === 'brl' ? brl(v) : f === 'pct' || el.dataset.field === 'pct' ? pf(v, 1) : nf(v, 1);
  });

  /* Acumulado citado nas análises */
  dash.draw('ac', (el) => {
    const d = dash.data('acumulado');
    done(el, d.status);
    const u = wh(el).uid;
    const row = d.status === 'ok' ? (d.data || []).find((r) => r.uid === u) : null;
    if (!row) { el.textContent = '—'; return; }
    const v = row[el.dataset.field];
    el.textContent = /^pct/.test(el.dataset.field) ? pf(v, 1) : /Ac$/.test(el.dataset.field) ? brl(v) : nf(v, 0);
  });

  /* Perspectivas sem registro (frase do topo) */
  dash.draw('cegas', (el) => {
    const d = dash.data('porPerspectiva');
    done(el, d.status);
    if (d.status !== 'ok') { el.textContent = '—'; return; }
    const xs = (d.data || []).filter((r) => r.comDado === 0).map((r) => T[L()].persp[r.perspectiva]);
    el.textContent = xs.length ? xs.join(', ') : T[L()].nenhuma;
  });

  /* Alertas */
  dash.draw('alertas', (el) => {
    const R = dash.data('resumo'), I = dash.data('ind'), PL = dash.data('planos'), TA = dash.data('tarefas'), A = dash.data('acumulado'), V = dash.data('valores');
    const st = statusOf(R, I, PL, TA, A, V);
    done(el, st);
    if (st === 'error') { el.replaceChildren(h('li', {class: 'up-err', text: T[L()].erro})); return; }
    if (st !== 'ok' || !R.data || !R.data[0]) { el.replaceChildren(); return; }
    const t = T[L()].alerts, r = R.data[0];
    const f = {
      planosSemTarefaAtiva: nf(r.planosSemTarefaAtiva), comPlano: nf(r.comPlano), abertasAtraso: nf(r.abertasAtraso), abertas: nf(r.abertas),
      pctTopResp: pf(r.pctTopResp, 1), topResp: r.topResp, topRespN: nf(r.topRespN), ativas: nf(r.ativas),
      solucoes: r.solucoes, vermelhos: nf(r.vermelhos)
    };
    const kpis = (I.data || []).filter((x) => x.tipo === 'kpi');
    const unid = {};
    kpis.forEach((x) => { unid[x.uid] = x.unidade; });
    const items = [];
    const add = (cls, ico, pair) => items.push(h('li', {class: `up-alert ${cls}`}, [
      h('span', {class: 'up-ico', 'aria-hidden': 'true'}, h('span', {text: ico})),
      h('div', null, [h('div', {class: 'up-at'}, pair[0]), h('div', {class: 'up-ad', text: pair[1]})])
    ]));
    const verm = kpis.filter((x) => x.farol === 'vermelho').sort((a, b) => (a.ultimoPct || 0) - (b.ultimoPct || 0));
    if (verm.length) add('crit', '!', t.verm(verm.length, verm.map((x) => `${x.nome} (${pf(x.ultimoPct, 1)}, ${mesTxt(x.ultimoMes)})`).join('; ')));
    const ilu = (A.data || []).filter((x) => x.pctAc !== null && x.pctAc < 90 && x.pctMes !== null && x.pctMes >= 90);
    if (ilu.length) add('crit', '!', t.ilusao(ilu.length, ilu.map((x) => `${x.nome}: ${pf(x.pctMes, 1)} / ${pf(x.pctAc, 1)}`).join('; '), mesTxt(ilu[0].ultimoMes)));
    if (r.planosSemTarefaAtiva > 0) add('crit', '!', t.planos(f, (PL.data || []).filter((p) => p.ativas === 0).map((p) => p.nome).join('; ')));
    if (r.abertasAtraso > 0) {
      const nomes = (TA.data || []).filter((x) => x.status !== 'Desativada' && !/^Concluida/.test(x.status) && /Atrasada$/.test(x.status))
        .map((x) => `${x.tarefa.length > 80 ? x.tarefa.slice(0, 78) + '…' : x.tarefa} (${pf(x.conclusao)})`).join('; ');
      add('warn', '!', t.abertas(f, nomes));
    }
    const porUid = {};
    (V.data || []).filter((v) => v.tipo === 'Apurado' && temV(v.meta) && Number(v.meta) > 0).forEach((v) => { (porUid[v.uid] = porUid[v.uid] || []).push(v); });
    kpis.forEach((x) => {
      const vs = (porUid[x.uid] || []).sort((a, b) => (a.mes < b.mes ? -1 : 1));
      for (let i = 1; i < vs.length; i++) {
        const de = Number(vs[i - 1].meta), para = Number(vs[i].meta);
        if (para / de >= 3) { add('warn', '!', t.regua({nome: x.nome, de: fu(de, x.unidade), para: fu(para, x.unidade), mes: mesTxt(vs[i].mes)})); break; }
      }
    });
    const pend = kpis.filter((x) => x.metaSemReal > 0).sort((a, b) => b.metaSemReal - a.metaSemReal);
    if (pend.length) add('warn', '!', t.pend(pend.length, pend.reduce((s, x) => s + x.metaSemReal, 0), pend.map((x) => `${x.nome} (${x.metaSemReal})`).join('; ')));
    if (r.pctTopResp >= 50) add('warn', '!', t.resp(f));
    const semReg = kpis.filter((x) => x.farol === 'sem_registro');
    if (semReg.length) add('info', 'i', t.semreg(semReg.length, semReg.map((x) => x.nome).join('; ')));
    const semMeta = kpis.filter((x) => x.farol === 'sem_farol');
    if (semMeta.length) add('info', 'i', t.semmeta(semMeta.map((x) => x.nome).join('; ')));
    if (r.vermelhos > 0 && r.solucoes < r.vermelhos) add('info', 'i', t.trat(f));
    el.replaceChildren(...items);
  });

  /* Título de ação da cobertura */
  dash.draw('covTitle', (el) => {
    const R = dash.data('resumo'), P = dash.data('porPerspectiva');
    const st = statusOf(R, P);
    done(el, st);
    if (st !== 'ok' || !R.data || !R.data[0]) { el.textContent = '—'; return; }
    const ps = P.data || [];
    const best = ps.slice().sort((a, b) => b.verdes - a.verdes)[0];
    const worst = ps.slice().sort((a, b) => b.vermelhos - a.vermelhos)[0];
    el.textContent = T[L()].covTitle({com: nf(R.data[0].comDado), total: nf(R.data[0].total), best: best ? T[L()].persp[best.perspectiva] : '—', worst: worst ? T[L()].persp[worst.perspectiva] : '—'});
  });

  /* Barras de cobertura por perspectiva */
  dash.draw('cobertura', (el) => {
    const P = dash.data('porPerspectiva');
    done(el, P.status);
    if (P.status === 'error') { errMsg(el); return; }
    if (P.status !== 'ok') { el.replaceChildren(); return; }
    const max = Math.max(1, ...(P.data || []).map((p) => p.total));
    const seg = (cls, n) => (n > 0 ? h('span', {class: `f-${cls}`, style: {width: (100 * n / max).toFixed(2) + '%'}}) : null);
    el.replaceChildren(...(P.data || []).map((p) => {
      const outros = Math.max(0, p.comDado - p.verdes - p.amarelos - p.vermelhos - p.naoComparavel);
      const verdesSo = p.verdes - (p.azuis || 0);
      const nome = T[L()].persp[p.perspectiva];
      return h('div', {class: 'up-cov-row', role: 'img', 'aria-label': `${nome}: ${p.comDado} / ${p.total}`}, [
        h('div', {class: 'up-cov-name', text: nome}),
        h('div', {class: 'up-cov-track'}, [seg('azul', p.azuis || 0), seg('verde', verdesSo), seg('amarelo', p.amarelos), seg('vermelho', p.vermelhos), seg('nao_comparavel', p.naoComparavel), seg('sem_farol', outros), seg('sem_registro', p.semDado)]),
        h('div', {class: 'up-cov-val'}, [B(nf(p.comDado)), ` / ${nf(p.total)} · ${pf(p.pctCobertura, 0)}`])
      ]);
    }));
  });

  /* Título da matriz */
  dash.draw('mxTitle', (el) => {
    const R = dash.data('resumo');
    done(el, R.status);
    if (R.status !== 'ok' || !R.data || !R.data[0]) { el.textContent = '—'; return; }
    el.textContent = T[L()].mxTitle({com: nf(R.data[0].comDado), sem: nf(R.data[0].semDado)});
  });

  /* Matriz mensal: um quadrado por indicador e mês */
  dash.draw('matriz', (el) => {
    const I = dash.data('ind'), V = dash.data('valores');
    const st = statusOf(I, V);
    done(el, st);
    if (st === 'error') { errMsg(el); return; }
    if (st !== 'ok') { el.replaceChildren(); return; }
    const t = T[L()];
    const byKey = {};
    (V.data || []).filter((v) => v.tipo === 'Apurado').forEach((v) => { byKey[v.uid + '|' + v.mes] = v; });
    const nomes = {}, unid = {};
    (I.data || []).forEach((r) => { nomes[r.uid] = r.nome; unid[r.uid] = r.unidade; });
    let tip = null;
    const show = (ev, c, cls) => {
      if (!tip) return;
      const v = byKey[c.dataset.u + '|' + c.dataset.m];
      const u = unid[c.dataset.u];
      const linha = v ? `${t.real}: ${fu(v.real, u)} · ${t.meta}: ${fu(v.meta, u)}${v.comparavel !== false && temV(v.pct) && temV(v.real) ? ` · ${pf(v.pct, 1)} ${t.daMeta}` : ''}` : t.semValor;
      tip.show(ev, nomes[c.dataset.u] || '', [`${mesTxt(c.dataset.m)} · ${t.farol[cls] || cls}`, linha]);
    };
    const refIdx = ((I.data || [])[0] || {}).mesRef || 0;
    const head = () => h('div', {class: 'up-mx-row'}, [h('div'), ...t.meses.map((m) => h('div', {class: 'up-mx-head', text: m}))]);
    const out = [];
    ['fin', 'cli', 'pro', 'apr'].forEach((p) => {
      const xs = (I.data || []).filter((r) => r.perspectiva === p && r.tipo === 'kpi').sort((a, b) => a.codigo.localeCompare(b.codigo) || a.nome.localeCompare(b.nome));
      if (!xs.length) return;
      const com = xs.filter((r) => r.nRegistros > 0).length;
      out.push(h('div', {class: 'up-mx-group'}, [h('span', {text: t.persp[p]}), h('span', {text: `${com} / ${xs.length}`})]), head());
      xs.forEach((r) => {
        const cells = [];
        for (let m = 1; m <= 12; m++) {
          const k = `${ANO}-${String(m).padStart(2, '0')}`;
          const v = byKey[r.uid + '|' + k];
          let cls = 'sem_registro';
          if (v) {
            if (temV(v.real)) cls = (v.comparavel === false && v.farol !== 'SemCor') ? 'nao_comparavel' : (colorMap[v.farol] || 'sem_farol');
            else if (temV(v.meta) && Number(v.meta) > 0 && (ANO * 12 + m - 1) <= refIdx) cls = 'pend';
          }
          const c = h('div', {class: `up-mx-cell f-${cls}`, tabindex: '0', 'data-u': r.uid, 'data-m': k, 'aria-label': `${r.nome}, ${mesTxt(k)}: ${t.farol[cls]}`});
          c.addEventListener('pointerenter', (ev) => show(ev, c, cls));
          c.addEventListener('pointermove', (ev) => show(ev, c, cls));
          c.addEventListener('pointerleave', () => tip.hide());
          c.addEventListener('click', (ev) => show(ev, c, cls));
          c.addEventListener('focus', () => { const bb = c.getBoundingClientRect(); show({clientX: bb.left + bb.width / 2, clientY: bb.top}, c, cls); });
          c.addEventListener('blur', () => tip.hide());
          cells.push(c);
        }
        out.push(h('div', {class: `up-mx-row${r.nRegistros ? '' : ' is-empty'}`}, [h('div', {class: 'up-mx-name', text: r.nome, title: r.nome}), ...cells]));
      });
    });
    el.replaceChildren(...out);
    tip = tipFor(el);
  });

  /* Pequenos múltiplos: evolução real × meta dos indicadores com dados */
  dash.draw('evolucao', (el) => {
    const I = dash.data('ind'), V = dash.data('valores');
    const st = statusOf(I, V);
    done(el, st);
    if (st === 'error') { errMsg(el); return; }
    if (st !== 'ok') { el.replaceChildren(); return; }
    const t = T[L()];
    const ord = {vermelho: 0, nao_comparavel: 1, amarelo: 2, sem_farol: 3, verde: 4, azul: 5, sem_registro: 6};
    const xs = (I.data || []).filter((r) => r.tipo === 'kpi' && (r.nRegistros > 0 || r.metaSemReal > 0)).sort((a, b) => (ord[a.farol] - ord[b.farol]) || a.codigo.localeCompare(b.codigo));
    if (!xs.length) { el.replaceChildren(h('p', {class: 'up-note', text: t.vazio})); return; }
    const cards = xs.map((r) => {
      const svgEl = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svgEl.setAttribute('role', 'img');
      svgEl.setAttribute('aria-label', r.nome);
      const card = h('div', {class: 'up-card up-sm-card', 'data-u': r.uid}, [
        h('h3', null, [h('span', {class: 'up-dot', style: {background: farolVar[r.farol]}}), r.nome]),
        h('div', {class: 'up-sm-meta'}),
        svgEl
      ]);
      return {r, card, svgEl};
    });
    el.replaceChildren(...cards.map((c) => c.card));
    cards.forEach(({r, card, svgEl}) => {
      const vs = (V.data || []).filter((v) => v.uid === r.uid && v.tipo === 'Apurado').map((v) => ({
        m: Number(v.mes.slice(5, 7)), mes: v.mes, real: temV(v.real) ? Number(v.real) : null, meta: temV(v.meta) ? Number(v.meta) : null,
        farol: v.farol, comparavel: v.comparavel, pct: v.pct
      })).sort((a, b) => a.m - b.m);
      const lastReal = vs.filter((v) => v.real !== null).slice(-1)[0];
      const lastMeta = vs.filter((v) => v.meta !== null && v.meta > 0).slice(-1)[0];
      card.querySelector('.up-sm-meta').textContent = lastReal
        ? t.evoMeta({real: fu(lastReal.real, r.unidade), pct: lastReal.comparavel !== false && temV(lastReal.pct) ? pf(lastReal.pct, 1) : null, mes: mesTxt(lastReal.mes)})
        : t.evoMeta({real: null, meta: lastMeta ? fu(lastMeta.meta, r.unidade) : '—', mes: lastMeta ? mesTxt(lastMeta.mes) : '—'});
      const svg = d3.select(svgEl);
      const W = svgEl.clientWidth || 260, H = 150;
      const m = {t: 12, r: 12, b: 22, l: 54};
      const x = d3.scaleLinear().domain([1, 12]).range([m.l, W - m.r]);
      const ymax = d3.max(vs, (v) => Math.max(v.real || 0, v.meta || 0)) || 1;
      const ymin = Math.min(0, d3.min(vs, (v) => Math.min(v.real === null ? 0 : v.real, v.meta === null ? 0 : v.meta)) || 0);
      const y = d3.scaleLinear().domain([ymin * 1.12, ymax * 1.12]).nice(4).range([H - m.b, m.t]);
      const tick = (d) => (r.unidade === 'R$' ? Math.abs(d).toLocaleString(loc(), {notation: 'compact', maximumFractionDigits: 1}).replace(/^/, d < 0 ? '−' : '') : nf(d, 1));
      svg.attr('viewBox', `0 0 ${W} ${H}`);
      svg.append('g').attr('transform', `translate(0,${H - m.b})`).call(d3.axisBottom(x).tickValues([1, 4, 7, 10, 12]).tickFormat((d) => t.mesesLong[d - 1]).tickSizeOuter(0));
      svg.append('g').attr('transform', `translate(${m.l},0)`).call(d3.axisLeft(y).ticks(4).tickSize(-(W - m.l - m.r)).tickFormat(tick))
        .call((g) => g.select('.domain').remove()).call((g) => g.selectAll('.tick line').attr('stroke-opacity', 0.6));
      const metas = vs.filter((v) => v.meta !== null);
      svg.append('path').datum(metas).attr('fill', 'none').attr('stroke-dasharray', '4 3').style('stroke', 'var(--cds-chart-reference)').attr('stroke-width', 1.5)
        .attr('d', d3.line().x((v) => x(v.m)).y((v) => y(v.meta)));
      const reais = vs.filter((v) => v.real !== null);
      svg.append('path').datum(reais).attr('fill', 'none').style('stroke', 'var(--up-navy)').attr('stroke-width', 2)
        .attr('d', d3.line().x((v) => x(v.m)).y((v) => y(v.real)));
      if (ymin < 0) svg.append('line').attr('x1', m.l).attr('x2', W - m.r).attr('y1', y(0)).attr('y2', y(0)).style('stroke', 'var(--color-fg)').attr('stroke-opacity', 0.35);
      const cor = (v) => (v.comparavel === false && v.farol !== 'SemCor' ? 'var(--up-none-strong)' : farolVar[colorMap[v.farol]] || 'var(--up-navy)');
      svg.selectAll('circle.r').data(reais).join('circle').attr('class', 'r').attr('cx', (v) => x(v.m)).attr('cy', (v) => y(v.real)).attr('r', 4.5)
        .style('fill', cor).style('stroke', 'var(--color-panel)').attr('stroke-width', 1.5);
      svg.selectAll('rect.p').data(vs.filter((v) => v.real === null && v.meta > 0 && (ANO * 12 + v.m - 1) <= (r.mesRef || 0))).join('rect').attr('class', 'p')
        .attr('x', (v) => x(v.m) - 4).attr('y', (v) => y(v.meta) - 4).attr('width', 8).attr('height', 8)
        .style('fill', 'none').style('stroke', 'var(--up-bad)').attr('stroke-width', 1.5);
      const tip = tipFor(card);
      svg.append('rect').attr('x', m.l).attr('y', m.t).attr('width', Math.max(0, W - m.l - m.r)).attr('height', H - m.t - m.b).style('fill', 'transparent')
        .on('pointermove click', (ev) => {
          const [px] = d3.pointer(ev);
          const mm = Math.max(1, Math.min(12, Math.round(x.invert(px))));
          const v = vs.find((z) => z.m === mm);
          tip.show(ev, t.mesesLong[mm - 1], [
            `${t.real}: ${v && v.real !== null ? fu(v.real, r.unidade) : t.semValor}`,
            `${t.meta}: ${v && v.meta !== null ? fu(v.meta, r.unidade) : '—'}`,
            v && v.real !== null && v.comparavel !== false && temV(v.pct) ? `${pf(v.pct, 1)} ${t.daMeta}` : null
          ]);
        })
        .on('pointerleave', () => tip.hide());
    });
  });

  /* Título do acumulado */
  dash.draw('acTitle', (el) => {
    const A = dash.data('acumulado');
    done(el, A.status);
    if (A.status !== 'ok') { el.textContent = '—'; return; }
    const xs = A.data || [];
    el.textContent = T[L()].acTitle({n: nf(xs.length), mes: nf(xs.filter((x) => x.pctMes !== null && x.pctMes >= 100).length), ac: nf(xs.filter((x) => x.pctAc !== null && x.pctAc >= 100).length)});
  });

  /* Barras do acumulado com marca do último mês */
  dash.draw('acum', (el) => {
    const A = dash.data('acumulado');
    done(el, A.status);
    if (A.status === 'error') { errMsg(el); return; }
    if (A.status !== 'ok') { el.replaceChildren(); return; }
    const t = T[L()];
    const xs = A.data || [];
    if (!xs.length) { el.replaceChildren(h('p', {class: 'up-note', text: t.vazio})); return; }
    const top = Math.max(150, Math.ceil(Math.max(...xs.map((x) => Math.max(x.pctAc || 0, x.pctMes || 0))) / 25) * 25);
    const pos = (v) => (100 * Math.max(0, Math.min(top, v)) / top).toFixed(2) + '%';
    const tickVals = [];
    for (let v = 0; v <= top; v += 50) tickVals.push(v);
    const axis = h('div', {class: 'up-ac-row axis', 'aria-hidden': 'true'}, [h('div'), h('div', {class: 'up-ac-axis'}, tickVals.map((v) => h('span', {style: {left: pos(v)}, text: v + '%'}))), h('div')]);
    const rows = xs.map((x) => {
      const cls = x.pctAc >= 100 ? 'ok' : x.pctAc >= 90 ? 'warn' : 'bad';
      const lab = t.acRow({ac: pf(x.pctAc, 1), pm: pf(x.pctMes, 1), mes: mesTxt(x.ultimoMes)});
      return h('div', {class: 'up-ac-row', 'data-key': x.uid, role: 'img', 'aria-label': `${x.nome}: ${lab.join('; ')}`}, [
        h('div', {class: 'up-ac-name', text: x.nome}),
        h('div', {class: 'up-ac-track'}, [
          h('div', {class: `up-ac-bar ${cls}`, style: {width: pos(x.pctAc || 0)}}),
          h('div', {class: 'up-ac-goal', style: {left: pos(100)}}),
          x.pctMes !== null ? h('div', {class: 'up-ac-month', style: {left: pos(x.pctMes)}, title: lab[1]}) : null
        ]),
        h('div', {class: 'up-ac-val'}, [h('b', {text: pf(x.pctAc, 1)}), h('small', {text: `${brl(x.realAc)} / ${brl(x.metaAc)}`}), h('small', {text: lab[1]})])
      ]);
    });
    el.replaceChildren(axis, ...rows);
  });

  /* Soluções de problemas */
  dash.draw('sols', (el) => {
    const S = dash.data('solucoes');
    done(el, S.status);
    if (S.status === 'error') { el.replaceChildren(h('li', {class: 'up-err', text: T[L()].erro})); return; }
    if (S.status !== 'ok') { el.replaceChildren(); return; }
    const t = T[L()];
    const xs = S.data || [];
    if (!xs.length) { el.replaceChildren(h('li', {class: 'up-note', text: t.solVazio})); return; }
    const dt = (s) => (s ? s.split('-').reverse().join('/') : null);
    el.replaceChildren(...xs.map((x0) => ({...x0, abertura: dt(x0.abertura), prazo: dt(x0.prazo), conclusao: dt(x0.conclusao)})).map((x) => h('li', {class: 'up-sol', 'data-key': x.id}, [
      h('span', {class: 'c', text: x.codigo || '—'}),
      h('span', {class: 'd', text: x.descricao}),
      h('span', {class: 'm', text: t.sol(x)})
    ])));
  });

  /* Título dos planos */
  dash.draw('planTitle', (el) => {
    const PL = dash.data('planos');
    done(el, PL.status);
    if (PL.status !== 'ok') { el.textContent = '—'; return; }
    const xs = PL.data || [];
    const com = xs.filter((p) => p.ativas > 0).length;
    el.textContent = T[L()].planTitle({com: nf(com), total: nf(xs.length), sem: nf(xs.length - com)});
  });

  /* Tabela de planos de ação */
  dash.draw('planos', (el) => {
    const PL = dash.data('planos');
    const t = T[L()];
    if (PL.status === 'error') { el.replaceChildren(h('tr', null, h('td', {colspan: '9', class: 'up-err', text: t.erro}))); return; }
    if (PL.status !== 'ok') { el.replaceChildren(); return; }
    const tag = (cls, v) => h('span', {class: `up-tag ${cls}`, text: String(v)});
    el.replaceChildren(...(PL.data || []).map((p) => h('tr', {'data-key': p.uid}, [
      h('td', {class: 'name'}, [h('span', {class: 'up-dot', style: {background: farolVar[p.farol]}, title: t.farol[p.farol]}), p.nome]),
      h('td', {text: t.persp[p.perspectiva]}),
      h('td', {class: 'num', text: String(p.ativas)}),
      h('td', {class: 'num', text: String(p.concluidasPrazo)}),
      h('td', {class: 'num'}, p.concluidasAtraso ? tag('warn', p.concluidasAtraso) : '0'),
      h('td', {class: 'num', text: String(p.andamento)}),
      h('td', {class: 'num'}, [String(p.planejadas), p.atrasadasAbertas ? ' ' : null, p.atrasadasAbertas ? tag('bad', p.atrasadasAbertas) : null]),
      h('td', {class: 'num', text: String(p.desativadas)}),
      h('td', null, p.ativas
        ? h('div', {class: 'up-prog'}, [h('div', {class: 'up-prog-track'}, h('span', {style: {width: (p.pctMedio || 0) + '%'}})), h('span', {text: pf(p.pctMedio)})])
        : tag('bad', t.sem))
    ])));
  });

  /* Barra de situação das tarefas */
  dash.draw('tarefasBar', (el) => {
    const R = dash.data('resumo');
    done(el, R.status);
    if (R.status === 'error') { errMsg(el); return; }
    if (R.status !== 'ok' || !R.data || !R.data[0]) { el.replaceChildren(); return; }
    const r = R.data[0], t = T[L()];
    const parts = [['cp', r.concluidasPrazo], ['ca', r.concluidasAtraso], ['an', r.andamentoPrazo], ['pp', r.planejadasPrazo], ['pa', r.abertasAtraso], ['de', r.desativadas]];
    const tot = parts.reduce((s, p) => s + p[1], 0) || 1;
    el.replaceChildren(...parts.filter((p) => p[1] > 0).map((p) => h('span', {class: `s-${p[0]}`, style: {flex: `${p[1]} 1 0`}, title: `${t.st[p[0]]}: ${p[1]}`, 'aria-label': `${t.st[p[0]]}: ${p[1]}`, text: p[1] / tot > 0.05 ? String(p[1]) : ''})));
  });

  /* Título do cronograma */
  dash.draw('gTitle', (el) => {
    const TA = dash.data('tarefas');
    done(el, TA.status);
    if (TA.status !== 'ok') { el.textContent = '—'; return; }
    const ab = (TA.data || []).filter((x) => x.status !== 'Desativada' && !/^Concluida/.test(x.status));
    const d0 = Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate());
    const lim = d0 + 30 * 864e5;
    const prox = ab.filter((x) => { if (!x.fimPrev) return false; const ms = Date.parse(x.fimPrev + 'T00:00:00Z'); return ms >= d0 && ms <= lim; }).length;
    el.textContent = T[L()].gTitle({abertas: nf(ab.length), atraso: nf(ab.filter((x) => /Atrasada$/.test(x.status)).length), prox: nf(prox)});
  });

  /* Cronograma das iniciativas abertas */
  dash.draw('gantt', (el) => {
    const TA = dash.data('tarefas');
    done(el, TA.status);
    if (TA.status === 'error') { errMsg(el); return; }
    if (TA.status !== 'ok') { el.replaceChildren(); return; }
    const t = T[L()];
    const ab = (TA.data || []).filter((x) => x.status !== 'Desativada' && !/^Concluida/.test(x.status) && x.inicioPrev && x.fimPrev)
      .sort((a, b) => (/Atrasada$/.test(b.status) - /Atrasada$/.test(a.status)) || (a.fimPrev < b.fimPrev ? -1 : 1));
    if (!ab.length) { el.replaceChildren(); return; }
    const D = (s) => Date.parse(s + 'T00:00:00Z');
    const t0 = Math.min(...ab.map((x) => D(x.inicioPrev)), today.getTime());
    const t1 = Math.max(...ab.map((x) => D(x.fimPrev)), today.getTime());
    const pos = (ms) => 100 * (ms - t0) / Math.max(1, t1 - t0);
    const ticks = [];
    const s0 = new Date(t0);
    let cur = Date.UTC(s0.getUTCFullYear(), s0.getUTCMonth(), 1);
    while (cur <= t1) { const dd = new Date(cur); if (dd.getUTCMonth() % 3 === 0 && cur >= t0) ticks.push(cur); cur = Date.UTC(dd.getUTCFullYear(), dd.getUTCMonth() + 1, 1); }
    const axis = h('div', {class: 'up-g-axis', 'aria-hidden': 'true'}, ticks.map((ms) => { const dd = new Date(ms); return h('span', {style: {left: pos(ms).toFixed(2) + '%'}, text: `${t.mesesLong[dd.getUTCMonth()]}/${String(dd.getUTCFullYear()).slice(2)}`}); }));
    const tPos = pos(today.getTime()).toFixed(2) + '%';
    const rows = ab.map((x) => {
      const late = /Atrasada$/.test(x.status);
      const l = pos(D(x.inicioPrev)), w = Math.max(1.2, pos(D(x.fimPrev)) - l);
      const nome = x.tarefa.length > 110 ? x.tarefa.slice(0, 108) + '…' : x.tarefa;
      const link = (String(x.url || '').startsWith('https://') || String(x.url || '').startsWith('http://')) ? h('a', {href: x.url, target: '_blank', rel: 'noopener', text: t.abrir}) : null;
      return h('div', {class: 'up-g-row', 'data-key': x.id}, [
        h('div', {class: 'up-g-lbl'}, [
          h('span', {class: 't', text: nome}),
          h('span', {class: 'm'}, [late ? h('span', {class: 'up-tag bad', text: t.atrasada}) : null, late ? ' ' : null, `${pf(x.conclusao)} · ${t.vence} ${mesTxt(x.fimPrev.slice(0, 7))}`])
        ]),
        h('div', {class: 'up-g-track', role: 'img', 'aria-label': `${nome}: ${pf(x.conclusao)}, ${t.vence} ${x.fimPrev}`}, [
          h('div', {class: `up-g-bar${late ? ' late' : ''}`, style: {left: l.toFixed(2) + '%', width: w.toFixed(2) + '%'}}, h('i', {style: {width: (Number(x.conclusao) || 0) + '%'}})),
          h('div', {class: 'up-g-today', style: {left: tPos}, title: t.hoje})
        ]),
        h('div', {class: 'up-g-sub'}, [`${x.indicador} · ${x.responsavel || ''}`, link ? ' · ' : null, link])
      ]);
    });
    el.replaceChildren(axis, ...rows);
  });
})();
