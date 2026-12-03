<div align="center">

# 📊 Painel BSC · Stratws

**Uma skill de IA que transforma os dados do Stratws em um painel de desempenho estratégico pronto para o comitê.**

Faróis por perspectiva do Balanced Scorecard · mês × acumulado · planos de ação · iniciativas atrasadas · alertas críticos · análises e recomendações · perguntas de Sistema 2 · português e espanhol

[![Agent Skills](https://img.shields.io/badge/formato-Agent%20Skills-6E56CF)](https://agentskills.io)
[![Claude](https://img.shields.io/badge/Claude-compatível-D97757)](docs/INSTALACAO.md#claude-claudeai-desktop-e-cowork)
[![ChatGPT](https://img.shields.io/badge/ChatGPT%20%2F%20Codex-compatível-10A37F)](docs/INSTALACAO.md#chatgpt-e-codex)
[![MCP](https://img.shields.io/badge/conector-MCP%20Stratws-284362)](docs/CONECTOR-STRATWS.md)
[![Idiomas](https://img.shields.io/badge/idiomas-PT%20%7C%20ES-2B6F67)](#)
[![Licença](https://img.shields.io/badge/licença-MIT-lightgrey)](LICENSE)

<img src="docs/img/01-sistema1.png" alt="Cabeçalho e Sistema 1 do painel de exemplo" width="900">

<sub>Exemplo com a empresa fictícia <i>Exemplar Advogados</i> e dados sintéticos.</sub>

</div>

---

## O que a skill faz

Você pede, em linguagem natural, *“monte o painel BSC do cliente X a partir do Stratws”*. O agente:

1. **consulta o Stratws** pelo conector MCP (indicadores, valores mensais, planos de ação, tarefas, soluções de problemas e projetos);
2. **calcula** cobertura de medição, faróis por perspectiva, acumulado do ano, metas sem lançamento, mudanças de meta e execução dos planos;
3. **redige** a leitura de cada perspectiva, as recomendações e as perguntas para o comitê, com cada número ligado ao dado de origem;
4. **entrega** o painel: ao vivo no Claude ou como um arquivo HTML autônomo em qualquer outra ferramenta.

| Modo | Ferramentas | Resultado |
|---|---|---|
| 🟢 **Ao vivo** | Claude (claude.ai, desktop, Cowork) | Artefato que consulta o Stratws a cada abertura, com o acesso de quem abre |
| 📦 **Autônomo** | ChatGPT, Codex, Claude Code ou qualquer agente com execução de código | Um único `.html` com os dados congelados na data, para enviar ou hospedar |

## Galeria

| | |
|---|---|
| <img src="docs/img/02-alertas.png" alt="Alertas"> **Fatores críticos de alerta**: vermelhos, ilusão do mês, metas que mudaram, lacunas de lançamento | <img src="docs/img/03-cobertura-acumulado.png" alt="Cobertura e acumulado"> **Onde está o desempenho** e **o mês contra o ano** |
| <img src="docs/img/04-matriz.png" alt="Matriz mensal"> **Mapa mensal**: um quadrado por KPI e mês, com dica ao passar o cursor | <img src="docs/img/05-evolucao.png" alt="Evolução"> **Real × meta**, pequenos múltiplos ordenados pelos vermelhos |
| <img src="docs/img/06-planos-iniciativas.png" alt="Planos e iniciativas"> **Planos de ação** e **cronograma** das iniciativas abertas | <img src="docs/img/07-perspectivas.png" alt="Perspectivas"> **Leitura por perspectiva** com recomendações |
| <img src="docs/img/08-sistema2.png" alt="Sistema 2"> **Sistema 2**: perguntas contra armadilhas de julgamento | <img src="docs/img/09-espanhol.png" alt="Espanhol"> **Seletor PT/ES** em toda a página |

<p align="center"><img src="docs/img/10-celular.png" alt="Versão para celular" width="260"><br><sub>Layout responsivo para celular</sub></p>

### 👉 [Abrir o painel de exemplo ao vivo](https://professordyx.github.io/painel-bsc-stratws/examples/exemplar-advogados/painel-exemplar.html) · [versão em espanhol](https://professordyx.github.io/painel-bsc-stratws/examples/exemplar-advogados/painel-exemplar.html?lang=es)

## Como funciona

```mermaid
flowchart LR
    A[Pedido em linguagem natural] --> B[Conector MCP do Stratws]
    B --> C[Respostas brutas<br/>indicadores · valores · tarefas<br/>soluções · projetos]
    C --> D[calcs.js<br/>faróis · cobertura · acumulado<br/>planos · resumo]
    D --> E[Análise redigida pelo agente<br/>conteudo_cliente.py]
    E --> F[gen_html.py<br/>index.html PT/ES]
    F --> G{Ferramenta}
    G -->|Claude| H[🟢 Artefato ao vivo]
    G -->|ChatGPT · Codex · outros| I[📦 HTML autônomo<br/>--snapshot]
```

## Início rápido

1. **Configure o conector MCP do Stratws** na sua ferramenta → [guia do conector](docs/CONECTOR-STRATWS.md).
2. **Instale a skill** (baixe [`dist/painel-bsc-stratws.skill`](dist/painel-bsc-stratws.skill), que é um ZIP) → [manual de instalação](docs/INSTALACAO.md).
3. **Peça o painel:**

```text
Monte o painel BSC da empresa Exemplar Advogados a partir do Stratws,
com análise por perspectiva e seletor português/espanhol.
```

Mais exemplos de pedidos e o passo a passo do exemplo em [docs/EXEMPLOS.md](docs/EXEMPLOS.md). Ajustes por cliente (perspectivas, cores, logos, acumulado) em [docs/CONFIGURACAO.md](docs/CONFIGURACAO.md).

## Fundamentos

- **Storytelling with Data** (Knaflic, 2015): cada seção abre com um título que já diz a conclusão; cor só para o que pede atenção.
- **Rápido e devagar** (Kahneman, 2011): a faixa superior foi feita para o Sistema 1, com sinais lidos em segundos. A comparação mês × acumulado e as perguntas finais exigem o Sistema 2 e enfrentam armadilhas como ancoragem, substituição da pergunta, falácia do planejamento e lei dos pequenos números.
- **Balanced Scorecard** (Kaplan & Norton, 1996): leitura por perspectiva (financeira, clientes, processos internos, aprendizado e crescimento).

## Estrutura do repositório

```text
painel-bsc-stratws/          ← a skill (pasta que vai no ZIP)
├── SKILL.md                 ← instruções que o agente segue
├── assets/                  ← calcs.js · draw.js · style.css · logos · shim
├── scripts/                 ← gen_html · build_local · datasets · sim · verificar
└── references/aprendizados.md
examples/exemplar-advogados/ ← dados sintéticos, conteúdo e painel gerado
docs/                        ← manuais e imagens
dist/painel-bsc-stratws.skill← pacote pronto para instalar
```

## Privacidade

O painel ao vivo consulta o Stratws com as credenciais de quem o abre: cada pessoa vê apenas o que já pode ver no Stratws. A versão autônoma embute os dados no arquivo, então trate-a como documento confidencial do cliente (envie por canal seguro ou hospede com senha). O exemplo deste repositório é inteiramente fictício.

## Autor

**Prof. Dr. Diocélio Goulart**: consultor em estratégia, transformação digital e IA aplicada aos negócios. Contribuições são bem-vindas via *issues* e *pull requests*.

## Referências

- Kahneman, D. (2011). *Thinking, fast and slow*. Farrar, Straus and Giroux.
- Kaplan, R. S., & Norton, D. P. (1996). *The balanced scorecard: Translating strategy into action*. Harvard Business School Press.
- Knaflic, C. N. (2015). *Storytelling with data: A data visualization guide for business professionals*. Wiley.

---

<sub>🇪🇸 Skill de IA que convierte los datos de Stratws en un panel BSC bilingüe (PT/ES). · 🇬🇧 AI skill that turns Stratws data into a bilingual (PT/ES) Balanced Scorecard dashboard. Works with any tool that supports the Agent Skills format.</sub>
