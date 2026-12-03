# 🔌 Configurar o conector MCP do Stratws

A skill lê os dados pelo **Model Context Protocol (MCP)**: o Stratws expõe um servidor MCP remoto com ferramentas como `tenant_list_organizations`, `indicator_list`, `indicator_list_values`, `tasks_list`, `problem_solutions_list` e `project_list`. Você conecta esse servidor uma vez na sua ferramenta de IA e passa a consultar o Stratws em linguagem natural.

> **Antes de começar**
> - Peça ao administrador do Stratws da sua organização (ou ao suporte do Stratws) a **URL do servidor MCP** e o método de autenticação. Este guia não publica uma URL porque ela é fornecida pelo próprio Stratws.
> - Tenha um usuário do Stratws com acesso às unidades gerenciais dos clientes.
> - O servidor MCP precisa estar acessível pela internet (HTTPS): as ferramentas em nuvem conectam a partir da infraestrutura delas, não do seu computador.

## Claude

1. **Customize → Connectors**, clique em **+** → **Add custom connector**.
2. Nome: `Stratws`. URL: a URL do servidor MCP recebida do Stratws.
3. Revise a autenticação detectada (OAuth ou cabeçalho com chave) e clique em **Add**.
4. Clique em **Connect** e entre com seu usuário do Stratws.
5. Teste: *“Usando o Stratws, quais empresas eu tenho acesso?”* O Claude deve chamar `tenant_list_organizations`.

Em planos Team/Enterprise, o proprietário da organização adiciona o conector e cada pessoa faz a própria conexão. Referência: [Get started with custom connectors using remote MCP](https://support.claude.com/en/articles/11175166).

> **Importante:** o nome do conector deve ser **Stratws**, porque é esse nome que os datasets ao vivo da skill usam (`"connector": "Stratws"`). Se você usar outro nome, ajuste-o em `scripts/datasets.py`.

## Claude Code

```bash
claude mcp add --transport http stratws <URL_DO_SERVIDOR_MCP>
claude mcp list          # confira o status; /mcp dentro do Claude Code autentica
```

## ChatGPT

1. No ChatGPT web, abra **Plugins**, clique em **+** → **Add custom MCP server** (em versões anteriores: **Settings → Apps → Advanced settings → Developer mode → Create app**).
2. Informe nome `Stratws`, a URL do servidor MCP e o tipo de autenticação.
3. Conclua o login no Stratws.
4. Em uma conversa, habilite o Stratws e teste com a mesma pergunta acima.

Os recursos dependem do plano e das permissões do workspace (em alguns planos, conectores personalizados ficam restritos a leitura, o que basta para esta skill, que só lê). Referência: [Developer mode e MCP no ChatGPT](https://developers.openai.com/api/docs/guides/developer-mode).

## Codex e outros clientes MCP

Adicione o servidor remoto na configuração de MCP da ferramenta, com transporte HTTP e a URL fornecida pelo Stratws. Consulte a documentação da ferramenta para o formato do arquivo de configuração.

## Ferramentas usadas pela skill

| Ferramenta MCP | Para quê |
|---|---|
| `tenant_list_organizations` | identificar a empresa (`tenantId`, obrigatório em todas as chamadas) |
| `management_plan_list` | plano de gestão do ano |
| `management_unit_list` | unidade gerencial do cliente |
| `indicator_list` | cadastro de indicadores e objetivos, com os planos de ação vinculados |
| `indicator_list_values` | real, meta, farol e percentual mês a mês |
| `tasks_list` | tarefas dos planos de ação |
| `problem_solutions_list` | soluções de problemas e iniciativas estratégicas |
| `project_list` | projetos da unidade |

A skill **só lê**. Ela não cria, edita nem exclui nada no Stratws.

## Segurança

- Cada pessoa conecta com o próprio usuário; o painel ao vivo mostra apenas o que essa pessoa já vê no Stratws.
- Não coloque chaves de API em arquivos da skill nem no HTML gerado.
- A versão autônoma embute os dados: trate o arquivo como confidencial.
