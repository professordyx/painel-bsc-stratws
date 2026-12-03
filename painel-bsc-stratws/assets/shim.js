/* Substituto local do ambiente de dashboards do Claude: lê a fotografia de dados embutida
   (window.UP_RAW), executa os mesmos loaders, cálculos e desenhos do painel original. */
(function () {
  const loaders = {}, calcs = {}, draws = {}, onDataFns = [];
  const cache = {};
  let params = {lang: 'pt'};
  try {
    const q = new URLSearchParams(location.search).get('lang');
    const s = localStorage.getItem('bsc-painel-lang');
    if (q === 'es' || q === 'pt') params.lang = q; else if (s === 'es' || s === 'pt') params.lang = s;
  } catch (e) { /* armazenamento indisponível */ }

  function rowsOf(out) {
    if (Array.isArray(out)) return out;
    if (out && Array.isArray(out.rows)) return out.rows;
    if (out && Array.isArray(out.data)) return out.data;
    return [];
  }
  function compute(id) {
    if (id in cache) return cache[id];
    let res;
    try {
      if (loaders[id]) {
        res = {status: 'ok', data: rowsOf(loaders[id]({answer: (window.UP_RAW || {})[id]}))};
      } else if (calcs[id]) {
        const ins = calcs[id].inputs.map((i) => compute(i));
        if (ins.some((x) => x.status !== 'ok')) res = {status: 'error', data: null};
        else res = {status: 'ok', data: calcs[id].fn(...ins.map((x) => x.data))};
      } else res = {status: 'missing', data: []};
    } catch (e) {
      console.error('[painel] falha em ' + id, e);
      res = {status: 'error', data: [], message: String(e)};
    }
    cache[id] = res;
    return res;
  }
  function runAll() {
    onDataFns.forEach((fn) => { try { fn(); } catch (e) { console.error(e); } });
    Object.keys(draws).forEach((name) => {
      document.querySelectorAll('[data-draw="' + name + '"]').forEach((el) => {
        try { draws[name](el); } catch (e) { console.error('[painel] desenho ' + name, e); }
      });
    });
  }
  window.dash = {
    loader: (id, o) => { loaders[id] = o.fn; },
    calc: (id, o) => { calcs[id] = o; },
    draw: (name, fn) => { if (typeof fn === 'function') draws[name] = fn; else if (fn && fn.update) draws[name] = (el) => fn.update(el, fn.mount ? fn.mount(el) : null); },
    onData: (fn) => { onDataFns.push(fn); },
    data: (id) => compute(id),
    params: () => Object.assign({}, params),
    setParams: (o) => {
      params = Object.assign({}, params, o);
      try { localStorage.setItem('bsc-painel-lang', params.lang); } catch (e) { /* sem armazenamento */ }
      runAll();
    },
    resetParams: () => { params = {lang: 'pt'}; runAll(); },
    setLink: () => {},
    refresh: () => {},
    colors: ['var(--up-navy)', 'var(--up-teal)', 'var(--up-roxo)', 'var(--up-laranja)']
  };
  let w = window.innerWidth, t = null;
  window.addEventListener('resize', () => {
    if (Math.abs(window.innerWidth - w) < 24) return;
    w = window.innerWidth; clearTimeout(t); t = setTimeout(runAll, 180);
  });
  function syncLang() {
    document.querySelectorAll('.up-lang [data-lang]').forEach((b) => b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === params.lang)));
    document.querySelectorAll('.up').forEach((r) => r.classList.toggle('up-es', params.lang === 'es'));
  }
  document.addEventListener('click', (ev) => {
    const a = ev.target && ev.target.closest ? ev.target.closest('.up-lang [data-lang]') : null;
    if (!a) return;
    ev.preventDefault();
    const l = a.getAttribute('data-lang') === 'es' ? 'es' : 'pt';
    try { history.replaceState(null, '', '?lang=' + l + location.hash); } catch (e) { /* sem histórico */ }
    window.dash.setParams({lang: l});
    syncLang();
  }, true);
  window.UP_START = () => { runAll(); syncLang(); };
})();
