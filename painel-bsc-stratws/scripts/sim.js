// Simula loaders e cálculos com respostas salvas do Stratws, sem navegador.
// Uso: node sim.js <calcs.js do cliente> <dir_respostas>
const fs = require('fs'), path = require('path');
const [calcsPath, dir] = process.argv.slice(2);
const loaders = {}, calcs = {};
global.window = {};
global.dash = {loader: (id, o) => (loaders[id] = o.fn), calc: (id, o) => (calcs[id] = o), params: () => ({})};
eval(fs.readFileSync(calcsPath, 'utf8'));
const rd = (n) => { const p = path.join(dir, n + '.json'); return fs.existsSync(p) ? JSON.parse(fs.readFileSync(p, 'utf8')) : {}; };
const rows = (o) => (Array.isArray(o) ? o : o.rows || o.data || []);
const D = {};
for (const id of ['indicadores', 'valores', 'tarefas', 'solucoes', 'projetos']) D[id] = rows(loaders[id]({answer: rd(id)}));
for (const id of ['ind', 'porPerspectiva', 'planos', 'acumulado', 'resumo']) { const c = calcs[id]; D[id] = c.fn(...c.inputs.map((i) => D[i])); }
console.log('RESUMO', JSON.stringify(D.resumo[0]));
console.table(D.porPerspectiva);
console.table(D.acumulado.map((a) => ({nome: a.nome, meses: a.meses, pctAc: a.pctAc, pctMes: a.pctMes})));
console.table(D.planos.map((p) => ({nome: p.nome.slice(0, 40), ativas: p.ativas, cp: p.concluidasPrazo, ca: p.concluidasAtraso, abertasAtraso: p.atrasadasAbertas, pct: p.pctMedio})));
console.table(D.ind.filter((r) => r.tipo === 'kpi').map((r) => ({p: r.perspectiva, nome: r.nome.slice(0, 45), farol: r.farol, mes: r.ultimoMes, pct: r.ultimoPct && Math.round(r.ultimoPct), pend: r.metaSemReal})));
fs.writeFileSync(path.join(dir, 'D.json'), JSON.stringify(D));
