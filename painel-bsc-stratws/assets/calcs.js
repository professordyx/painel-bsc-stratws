/* Carga e cálculos do painel. Cada loader só reorganiza a resposta do Stratws em linhas. */
/* ===== CONFIGURAÇÃO DO CLIENTE (única parte a editar neste arquivo) =====
   persp: área de resultado do Stratws -> perspectiva BSC (fin, cli, pro, apr).
          A chave pode ser o nome exato da área ou o primeiro caractere dela (ex.: '1' para '1) Perenidade').
   acumulado: expressão regular (texto) dos KPIs de fluxo em R$ que entram no acumulado do ano. '' desliga.
   receitaPrincipal: expressão regular (texto) do KPI exibido no cartão de acumulado do Sistema 1.
   ano: ano do plano de gestão. diaFechamento: dia do mês seguinte em que o lançamento vence. */
window.BSC_CFG = {
  persp: {'1': 'fin', '2': 'cli', '3': 'pro', '4': 'apr'},
  acumulado: '^P[12] - (ROB|LL|MC) ',
  receitaPrincipal: '^P1 - ROB da Exemplar',
  ano: 2026,
  diaFechamento: 15
};
/* ======================================================================= */


dash.loader('indicadores', {
  description: 'Transforma a lista de indicadores do plano (campo Indicators) em uma linha por indicador.',
  fn: ({answer}) => {
    const a = typeof answer === 'string' ? JSON.parse(answer) : answer;
    if (a && a.error) throw new Error(a.error.message || String(a.error));
    const list = (a && a.Indicators) || [];
    const rows = list.map((i) => ({
      uid: i.Uid,
      nome: String(i.FullName || i.Name || '').trim(),
      area: i.ResultsArea,
      unidade: i.MeasurementUnit,
      frequencia: i.SpecificMonthlyFrequency,
      ativo: i.Active,
      planoAcao: (i.ActionPlanIds || [])[0] || null,
      nPlanos: (i.ActionPlanIds || []).length,
      tolAmarelo: i.ToleranceYellowUpper,
      tolVerde: i.ToleranceGreenUpper,
      tolAzul: i.ToleranceBlue
    }));
    return {
      columns: ['uid', 'nome', 'area', 'unidade', 'frequencia', 'ativo', 'planoAcao', 'nPlanos', 'tolAmarelo', 'tolVerde', 'tolAzul'],
      rows,
      truncated: (a && a.TotalCount || 0) > rows.length
    };
  }
});

dash.loader('valores', {
  description: 'Transforma os valores mensais (campo Values) em uma linha por indicador, mês e tipo (Apurado ou Acumulado).',
  fn: ({answer}) => {
    const a = typeof answer === 'string' ? JSON.parse(answer) : answer;
    if (a && a.error) throw new Error(a.error.message || String(a.error));
    const list = (a && a.Values) || [];
    const sem = (a && a.IndicatorUidsWithoutValues) || [];
    const rows = list.map((v) => ({
      uid: v.IndicatorUid,
      nome: String(v.IndicatorFullName || '').trim(),
      mes: String(v.Occurrence || '').slice(0, 7),
      tipo: v.ValueType,
      real: v.Real,
      meta: v.Target,
      metaInf: v.TargetLower,
      metaSup: v.TargetUpper,
      farol: v.Color,
      pct: v.AchievementPercentage,
      comparavel: v.AchievementComparable,
      variacao: v.Variance,
      polaridade: v.Polarity,
      responsavel: v.ResponsibleUserName
    }));
    return {
      data: rows,
      columns: ['uid', 'nome', 'mes', 'tipo', 'real', 'meta', 'metaInf', 'metaSup', 'farol', 'pct', 'comparavel', 'variacao', 'polaridade', 'responsavel'],
      truncated: false,
      meta: [{label: 'Indicadores sem nenhum valor no período', value: String(sem.length)}]
    };
  }
});

dash.loader('tarefas', {
  description: 'Transforma as tarefas dos planos de ação (campo Tasks) em uma linha por tarefa.',
  fn: ({answer}) => {
    const a = typeof answer === 'string' ? JSON.parse(answer) : answer;
    if (a && a.error) throw new Error(a.error.message || String(a.error));
    const list = (a && a.Tasks) || [];
    const d = (x) => (x ? String(x).slice(0, 10) : null);
    const rows = list.map((t) => ({
      id: t.Id,
      tarefa: String(t.What || '').trim(),
      planoId: t.ActionPlanId,
      indicadorUid: t.OwnerEntityUid,
      indicador: String(t.OwnerEntityName || '').replace(/[ ]*[(]%[)][ ]*$/, '').trim(),
      status: t.Status,
      conclusao: t.CompletionPercentage,
      inicioPrev: d(t.PlannedStart),
      fimPrev: d(t.PlannedEnd),
      inicioReal: d(t.ActualStart),
      fimReal: d(t.ActualEnd),
      responsavel: t.ResponsibleName,
      nivel: t.ParentTaskId ? 'subtarefa' : 'tarefa',
      subtarefas: t.SubtaskCount,
      url: t.Url
    }));
    return {
      columns: ['id', 'tarefa', 'planoId', 'indicadorUid', 'indicador', 'status', 'conclusao', 'inicioPrev', 'fimPrev', 'inicioReal', 'fimReal', 'responsavel', 'nivel', 'subtarefas', 'url'],
      rows,
      truncated: (a && a.TotalCount || 0) > rows.length
    };
  }
});

dash.loader('solucoes', {
  description: 'Lista as soluções de problemas (iniciativas e tratativas) do plano vigente (campo ProblemSolutions).',
  fn: ({answer}) => {
    const a = typeof answer === 'string' ? JSON.parse(answer) : answer;
    if (a && a.error) throw new Error(a.error.message || String(a.error));
    const list = (a && a.ProblemSolutions) || [];
    const d = (x) => (x ? String(x).slice(0, 10) : null);
    return {
      columns: ['id', 'codigo', 'descricao', 'responsavel', 'metodo', 'classificacao', 'area', 'abertura', 'prazo', 'conclusao'],
      rows: list.map((p) => ({id: p.Id || p.Uid, codigo: p.Code || '', descricao: String(p.Name || p.Description || '').trim(), responsavel: p.Owner || '', metodo: p.Method || '', classificacao: p.Classification || '', area: p.ResultArea || '', abertura: d(p.OpenedAt), prazo: d(p.PlannedCompletionDate), conclusao: d(p.CompletedAt)})),
      truncated: (a && a.TotalCount || 0) > list.length
    };
  }
});

dash.loader('projetos', {
  description: 'Lista os projetos visíveis no Stratws (campo Projects).',
  fn: ({answer}) => {
    const a = typeof answer === 'string' ? JSON.parse(answer) : answer;
    if (a && a.error) throw new Error(a.error.message || String(a.error));
    const list = (a && a.Projects) || [];
    return {columns: ['id', 'descricao', 'cancelado'], rows: list.map((p) => ({id: p.Id || p.Uid, descricao: p.Description || '', cancelado: !!p.IsCancelled})), truncated: (a && a.TotalCount || 0) > list.length};
  }
});

dash.calc('ind', {
  title: 'Situação de cada indicador',
  description: 'Junta cadastro e valores apurados: perspectiva BSC, último valor real, farol, meses com meta sem real e se o lançamento está em dia.',
  inputs: ['indicadores', 'valores'],
  fn: (indicadores, valores) => {
    const cfg = window.BSC_CFG || {};
    const persp = cfg.persp || {};
    const mapa = (area) => { const a = String(area || '').trim(); return persp[a] || persp[a.charAt(0)] || 'pro'; };
    const hoje = new Date();
    const ref = hoje.getUTCFullYear() * 12 + hoje.getUTCMonth() - (hoje.getUTCDate() >= (cfg.diaFechamento || 15) ? 1 : 2);
    const tem = (x) => x !== null && x !== undefined && x !== '';
    return indicadores.map((i) => {
      const vs = valores.filter((v) => v.uid === i.uid && v.tipo === 'Apurado').sort((a, b) => (a.mes < b.mes ? -1 : 1));
      const comReal = vs.filter((v) => tem(v.real));
      const u = comReal[comReal.length - 1];
      const idx = (mes) => { const [y, m] = mes.split('-').map(Number); return y * 12 + m - 1; };
      const metaSemReal = vs.filter((v) => !tem(v.real) && tem(v.meta) && Number(v.meta) > 0 && idx(v.mes) <= ref).length;
      let farol = 'sem_registro';
      if (u) {
        if (u.comparavel === false && u.farol !== 'SemCor') farol = 'nao_comparavel';
        else farol = ({Vermelho: 'vermelho', Verde: 'verde', Azul: 'azul', Amarelo: 'amarelo'})[u.farol] || 'sem_farol';
      }
      let emDia = null;
      if (u) {
        const [y, m] = u.mes.split('-').map(Number);
        const tol = /semestral/i.test(i.frequencia || '') ? 6 : /trimestral/i.test(i.frequencia || '') ? 3 : 1;
        emDia = (ref - (y * 12 + m - 1)) < tol;
      }
      return {
        uid: i.uid,
        nome: i.nome,
        area: i.area,
        perspectiva: mapa(i.area),
        tipo: /^[*]/.test(i.nome) ? 'objetivo' : 'kpi',
        codigo: (String(i.nome).replace(/^[*]/, '').match(/^[A-Z]+[0-9]*/) || [''])[0],
        temPlano: i.nPlanos > 0,
        planoAcao: i.planoAcao,
        nRegistros: comReal.length,
        ultimoMes: u ? u.mes : null,
        ultimoReal: u ? Number(u.real) : null,
        ultimaMeta: u && tem(u.meta) ? Number(u.meta) : null,
        ultimoPct: u && u.comparavel !== false && tem(u.pct) ? Number(u.pct) : null,
        polaridade: u ? u.polaridade : null,
        mesRef: ref,
        farol,
        emDia,
        metaSemReal,
        unidade: i.unidade,
        tolAmarelo: Number(i.tolAmarelo) || 0
      };
    });
  }
});

dash.calc('porPerspectiva', {
  title: 'Cobertura de medição por perspectiva',
  description: 'Conta indicadores, com e sem registro, e faróis do último valor em cada perspectiva do BSC.',
  inputs: ['ind'],
  fn: (ind) => ['fin', 'cli', 'pro', 'apr'].map((p) => {
    const xs = ind.filter((r) => r.perspectiva === p && r.tipo === 'kpi');
    const n = (f) => xs.filter((r) => r.farol === f).length;
    const comDado = xs.filter((r) => r.nRegistros > 0).length;
    return {
      perspectiva: p,
      total: xs.length,
      comDado,
      semDado: xs.length - comDado,
      pctCobertura: xs.length ? Math.round(1000 * comDado / xs.length) / 10 : 0,
      verdes: n('verde') + n('azul'),
      azuis: n('azul'),
      amarelos: n('amarelo'),
      vermelhos: n('vermelho'),
      naoComparavel: n('nao_comparavel'),
      semFarol: n('sem_farol'),
      comPlano: ind.filter((r) => r.perspectiva === p && r.temPlano).length,
      objetivos: ind.filter((r) => r.perspectiva === p && r.tipo === 'objetivo').length
    };
  })
});

dash.calc('planos', {
  title: 'Planos de ação por indicador',
  description: 'Para cada indicador com plano de ação: tarefas por situação e progresso médio das tarefas principais ativas.',
  inputs: ['ind', 'tarefas'],
  fn: (ind, tarefas) => ind.filter((r) => r.temPlano).map((r) => {
    const ts = tarefas.filter((t) => t.indicadorUid === r.uid);
    const at = ts.filter((t) => t.status !== 'Desativada');
    const c = (re) => at.filter((t) => re.test(t.status)).length;
    const principais = at.filter((t) => t.nivel === 'tarefa');
    const base = principais.length ? principais : at;
    const pctMedio = base.length ? Math.round(base.reduce((s, t) => s + Number(t.conclusao || 0), 0) / base.length) : null;
    return {
      uid: r.uid,
      nome: r.nome,
      perspectiva: r.perspectiva,
      farol: r.farol,
      total: ts.length,
      ativas: at.length,
      concluidasPrazo: c(/^Concluida.*NoPrazo$/),
      concluidasAtraso: c(/^Concluida.*Atrasada$/),
      andamento: c(/^EmAndamento/),
      planejadas: c(/^Planejada/),
      atrasadasAbertas: at.filter((t) => !/^Concluida/.test(t.status) && /Atrasada$/.test(t.status)).length,
      desativadas: ts.length - at.length,
      pctMedio
    };
  }).sort((a, b) => b.ativas - a.ativas)
});

dash.calc('acumulado', {
  title: 'Acumulado do ano contra o último mês',
  description: 'Para indicadores de fluxo em R$ (ROB, LL e margem de contribuição): soma do real e da meta nos meses com os dois valores, de janeiro ao último lançamento, comparada ao percentual do último mês.',
  inputs: ['ind', 'valores'],
  fn: (ind, valores) => {
    const tem = (x) => x !== null && x !== undefined && x !== '';
    const padrao = (window.BSC_CFG || {}).acumulado;
    if (!padrao) return [];
    const re = new RegExp(padrao);
    return ind.filter((r) => r.tipo === 'kpi' && r.unidade === 'R$' && re.test(r.nome)).map((r) => {
      const vs = valores.filter((v) => v.uid === r.uid && v.tipo === 'Apurado' && tem(v.real) && tem(v.meta) && Number(v.meta) > 0).sort((a, b) => (a.mes < b.mes ? -1 : 1));
      const realAc = vs.reduce((s, v) => s + Number(v.real), 0);
      const metaAc = vs.reduce((s, v) => s + Number(v.meta), 0);
      const u = vs[vs.length - 1];
      return {
        uid: r.uid,
        nome: r.nome,
        meses: vs.length,
        primeiroMes: vs.length ? vs[0].mes : null,
        ultimoMes: u ? u.mes : null,
        realAc,
        metaAc,
        pctAc: metaAc > 0 ? Math.round(1000 * realAc / metaAc) / 10 : null,
        pctMes: u && tem(u.pct) ? Math.round(10 * Number(u.pct)) / 10 : null,
        farolMes: r.farol
      };
    }).filter((x) => x.meses > 0).sort((a, b) => (a.pctAc || 0) - (b.pctAc || 0));
  }
});

dash.calc('resumo', {
  title: 'Resumo do plano',
  description: 'Totais de cobertura, faróis, execução das tarefas, concentração de responsáveis e qualidade do cadastro.',
  inputs: ['ind', 'tarefas', 'solucoes', 'projetos', 'indicadores'],
  fn: (indTodos, tarefas, solucoes, projetos, indicadores) => {
    const ind = indTodos.filter((r) => r.tipo === 'kpi');
    const total = ind.length;
    const comDado = ind.filter((r) => r.nRegistros > 0).length;
    const at = tarefas.filter((t) => t.status !== 'Desativada');
    const concl = at.filter((t) => /^Concluida/.test(t.status));
    const conclAtraso = concl.filter((t) => /Atrasada$/.test(t.status)).length;
    const abertas = at.filter((t) => !/^Concluida/.test(t.status));
    const abertasAtraso = abertas.filter((t) => /Atrasada$/.test(t.status)).length;
    const porResp = {};
    at.forEach((t) => { const k = t.responsavel || '—'; porResp[k] = (porResp[k] || 0) + 1; });
    const top = Object.entries(porResp).sort((a, b) => b[1] - a[1])[0] || ['—', 0];
    const comPlano = indTodos.filter((r) => r.temPlano);
    const planosSemTarefaAtiva = comPlano.filter((r) => !at.some((t) => t.indicadorUid === r.uid)).length;
    const pct = (a, b) => (b ? Math.round(1000 * a / b) / 10 : 0);
    return [{
      total,
      comDado,
      semDado: total - comDado,
      pctCobertura: pct(comDado, total),
      pctSemDado: pct(total - comDado, total),
      vermelhos: ind.filter((r) => r.farol === 'vermelho').length,
      verdes: ind.filter((r) => r.farol === 'verde' || r.farol === 'azul').length,
      azuis: ind.filter((r) => r.farol === 'azul').length,
      amarelos: ind.filter((r) => r.farol === 'amarelo').length,
      semFarol: ind.filter((r) => r.farol === 'sem_farol').length,
      objetivos: indTodos.length - total,
      solucoesAbertas: solucoes.filter((p) => !p.conclusao).length,
      naoComparavel: ind.filter((r) => r.farol === 'nao_comparavel').length,
      desatualizados: ind.filter((r) => r.emDia === false).length,
      comPlano: comPlano.length,
      planosSemTarefaAtiva,
      tarefas: tarefas.length,
      ativas: at.length,
      desativadas: tarefas.length - at.length,
      pctDesativadas: pct(tarefas.length - at.length, tarefas.length),
      concluidas: concl.length,
      concluidasPrazo: concl.length - conclAtraso,
      concluidasAtraso: conclAtraso,
      pctConclAtraso: pct(conclAtraso, concl.length),
      abertas: abertas.length,
      andamento: abertas.filter((t) => /^EmAndamento/.test(t.status)).length,
      andamentoPrazo: abertas.filter((t) => /^EmAndamento/.test(t.status) && !/Atrasada$/.test(t.status)).length,
      planejadasPrazo: abertas.filter((t) => /^Planejada/.test(t.status) && !/Atrasada$/.test(t.status)).length,
      abertasAtraso,
      topResp: top[0],
      topRespN: top[1],
      pctTopResp: pct(top[1], at.length),
      solucoes: solucoes.length,
      projetos: projetos.filter((p) => !p.cancelado).length,
      metaSemReal: ind.reduce((acc, r) => acc + r.metaSemReal, 0),
      finTotal: ind.filter((r) => r.perspectiva === 'fin').length,
      finOk: ind.filter((r) => r.perspectiva === 'fin' && (r.farol === 'verde' || r.farol === 'azul')).length,
      cliTotal: ind.filter((r) => r.perspectiva === 'cli').length,
      cliVermelhos: ind.filter((r) => r.perspectiva === 'cli' && r.farol === 'vermelho').length,
      kpisComLacuna: ind.filter((r) => r.metaSemReal > 0).length
    }];
  }
});
