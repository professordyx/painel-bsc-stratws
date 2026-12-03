# 🧩 Manual de instalação

A skill segue o formato aberto **Agent Skills**: uma pasta com um `SKILL.md` (instruções) e arquivos de apoio (`assets/`, `scripts/`, `references/`). Funciona em qualquer ferramenta que leia esse formato.

> **Pré-requisitos**
> - Execução de código habilitada na ferramenta (a skill roda Python e Node).
> - Conector MCP do Stratws configurado → [CONECTOR-STRATWS.md](CONECTOR-STRATWS.md).
> - Acesso, no Stratws, à unidade gerencial do cliente.

## Baixar o pacote

- **Pronto:** [`dist/painel-bsc-stratws.skill`](../dist/painel-bsc-stratws.skill). É um arquivo ZIP; renomeie para `.zip` se a ferramenta exigir essa extensão.
- **A partir do código:**

```bash
git clone https://github.com/professordyx/painel-bsc-stratws.git
cd painel-bsc-stratws
zip -r painel-bsc-stratws.zip painel-bsc-stratws    # o ZIP deve conter a PASTA, não os arquivos soltos
```

O ZIP precisa ter a pasta `painel-bsc-stratws/` no topo, com o `SKILL.md` dentro dela.

---

## Claude (claude.ai, desktop e Cowork)

1. Habilite a execução de código: **Settings → Capabilities → Code execution and file creation**. Em planos Team/Enterprise, o administrador habilita *Skills* e execução de código nas configurações da organização.
2. Vá em **Customize → Skills**, clique em **+** → **Create skill** → **Upload a skill**.
3. Envie o ZIP. A skill aparece na lista e pode ser ligada ou desligada.
4. Em uma conversa, peça o painel. O Claude ativa a skill pela descrição.

No Claude, a skill entrega o **modo ao vivo**: um artefato do tipo Data/Dashboard que consulta o Stratws a cada abertura. Na primeira abertura, o painel pede autorização para usar o conector.

Referência oficial: [Use skills in Claude](https://support.claude.com/en/articles/12512180).

## Claude Code

```bash
mkdir -p ~/.claude/skills
cp -r painel-bsc-stratws ~/.claude/skills/
npm i -g d3@7            # opcional: para o teste visual local
pip install playwright && playwright install chromium   # opcional: verificador visual
```

Adicione o servidor MCP do Stratws ao Claude Code (ver [CONECTOR-STRATWS.md](CONECTOR-STRATWS.md#claude-code)). Sem o tipo de artefato ao vivo, use o **modo autônomo** (`build_local.py --snapshot`).

## ChatGPT e Codex

O ChatGPT e o Codex aceitam skills no mesmo formato aberto.

- **ChatGPT (app desktop):** abra **Skills** na barra lateral e envie o ZIP (a disponibilidade varia por plano e configuração do workspace).
- **Codex (CLI/IDE):** copie a pasta para o diretório de skills do Codex, por exemplo `.agents/skills/painel-bsc-stratws` dentro do repositório de trabalho, ou para a pasta de skills do usuário indicada na documentação.

Nessas ferramentas a skill entrega o **modo autônomo**: um HTML único com os dados congelados na data. Configure o servidor MCP do Stratws conforme [CONECTOR-STRATWS.md](CONECTOR-STRATWS.md#chatgpt).

Referência oficial: [Build skills (ChatGPT e Codex)](https://learn.chatgpt.com/docs/build-skills).

## Outras ferramentas

Qualquer agente compatível com Agent Skills e com execução de código pode usar a skill: coloque a pasta no diretório de skills da ferramenta e configure o MCP do Stratws. Sem MCP, você pode colar ou anexar as respostas exportadas do Stratws nos arquivos `resp/*.json` e seguir o modo autônomo.

---

## Verificar a instalação

Peça à ferramenta:

```text
Use a skill painel-bsc-stratws e gere o painel de exemplo da Exemplar Advogados
com os dados de examples/exemplar-advogados/resp.
```

Ou rode localmente, a partir da raiz do repositório:

```bash
cd painel-bsc-stratws
E=../examples/exemplar-advogados
python3 scripts/gen_html.py scripts/conteudo_exemplo.py $E/index.html
python3 scripts/build_local.py assets $E/index.html $E/resp $E/logo-exemplar.svg teste.html --snapshot 03/12/2026
```

Abra `teste.html` no navegador: o resultado deve ser igual às imagens do README.

## Problemas comuns

| Sintoma | Causa provável | O que fazer |
|---|---|---|
| “An error occurred invoking …” no painel ao vivo | argumento `null` em um dataset | gere os datasets com `scripts/datasets.py` |
| Painel ao vivo parado em “carregando” | conector ainda não autorizado na sua tela | aprove o pedido de acesso ao Stratws no painel |
| `indicator_list` vazio | usuário sem vínculo à unidade gerencial | peça ao administrador do Stratws o acesso à UG |
| `build_local.py` não acha o d3 | d3 não instalado | `npm i d3@7` ou defina `D3_PATH` |
| Upload da skill recusado | ZIP com arquivos soltos na raiz | compacte a pasta, não o conteúdo dela |
