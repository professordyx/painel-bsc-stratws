# 💬 Exemplos de uso

## Pedidos

```text
Monte o painel BSC da empresa Exemplar Advogados a partir do Stratws,
nos mesmos moldes do painel anterior, com seletor português/espanhol.
```

```text
Quais ambientes do Stratws eu acesso? Depois gere o painel da unidade
"Comercial" com foco nos indicadores abaixo da meta.
```

```text
Gere a versão autônoma (HTML) do painel com os dados de hoje para eu enviar
ao cliente por e-mail.
```

```text
Atualize as análises do painel: os números de novembro já foram lançados.
```

## O exemplo deste repositório

A pasta [`examples/exemplar-advogados`](../examples/exemplar-advogados) traz um caso completo com uma empresa fictícia e dados sintéticos:

| Arquivo | O que é |
|---|---|
| `resp/*.json` | respostas no formato das ferramentas MCP do Stratws |
| `logo-exemplar.svg` | logo fictício |
| `index.html` | página gerada por `gen_html.py` a partir de `painel-bsc-stratws/scripts/conteudo_exemplo.py` |
| `painel-exemplar.html` | painel autônomo pronto (abra no navegador) |

Reproduzir:

```bash
cd painel-bsc-stratws
npm i d3@7
E=../examples/exemplar-advogados
node scripts/sim.js assets/calcs.js $E/resp            # tabelas dos cálculos no terminal
python3 scripts/gen_html.py scripts/conteudo_exemplo.py $E/index.html
python3 scripts/build_local.py assets $E/index.html $E/resp $E/logo-exemplar.svg painel.html --snapshot 03/12/2026
python3 scripts/verificar.py "$(pwd)/painel.html"     # capturas e lista de erros (Playwright)
```

## O que o exemplo mostra

- **Manchete:** o resultado financeiro virou em junho, o mercado não acompanhou, e o mês isolado esconde o ano.
- **Mês × acumulado:** 6 de 9 indicadores de receita e margem bateram a meta no último mês; no acumulado, 3.
- **Mudança de meta:** o painel detecta metas multiplicadas no meio do ano e avisa que parte do vermelho é mudança de régua, não queda de desempenho.
- **Execução:** só 1 de 6 planos de ação tem tarefas, e todas as tarefas abertas estão atrasadas.
- **Sistema 2:** perguntas sobre o que se vê ser tudo o que há, ancoragem, substituição da pergunta, falácia do planejamento, lei dos pequenos números e pré-mortem.
