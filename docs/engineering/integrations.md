---
name: integrations
description: Papel das ferramentas do time e dos MCPs no fluxo do projeto.
alwaysApply: false
---

# Integrações e MCPs — meu-doc-app

> Ferramentas que o time já usa e os MCP servers propostos para conectá-las ao Claude Code, ajudando a rodar, documentar e integrar sem sair do fluxo. Gerado pela skill `/integracoes`.

## Ferramentas do time

| Categoria         | Ferramenta               | Processo / observação                |
| ----------------- | ------------------------ | ------------------------------------ |
| Gestão de projeto | <Jira/Trello/Linear>     | <Scrum / Kanban / Waterfall>         |
| Documentação      | <Confluence/Notion>      | <onde mora a doc viva>               |
| Código & CI       | GitHub                   | Repositório local; sem MCP conectado |
| Cloud             | <AWS/GCP/Azure>          | <regiões, contas>                    |
| Observabilidade   | <Datadog/Sentry/Grafana> | <onde os alertas chegam>             |
| Comunicação       | <Slack/Teams>            | <canal de alertas/incidentes>        |

## MCPs propostos

| Ferramenta        | MCP server (proposto)      | Conta/workspace (validada) | O que habilita                                              | Status   |
| ----------------- | -------------------------- | -------------------------- | ----------------------------------------------------------- | -------- |
| Jira / Confluence | Atlassian (oficial)        | —                          | ler/criar issues e páginas; sync                            | pendente |
| Notion            | Notion (oficial)           | —                          | publicar vision/roadmap; buscar docs                        | pendente |
| GitHub            | GitHub (oficial)           | —                          | PRs, issues, code review, releases                          | proposto |
| GitLab            | GitLab (oficial/community) | —                          | MRs, issues, pipelines                                      | opcional |
| AWS               | AWS Labs MCP               | —                          | consultar recursos, custos, docs                            | opcional |
| GCP               | Google Cloud MCP / Toolbox | —                          | recursos, dados                                             | opcional |
| Azure             | Azure MCP (oficial)        | —                          | recursos, deploy                                            | opcional |
| Sentry / Datadog  | Sentry / Datadog MCP       | —                          | erros, métricas, alertas no contexto                        | opcional |
| Slack             | Slack MCP                  | —                          | notificar status/alertas ao time                            | opcional |
| Libs / APIs       | Context7 MCP               | (público)                  | lookup de libs na verificação de conhecimento (`CLAUDE.md`) | proposto |

## Estado atual

- Nenhum MCP validado detectado no workspace atual.
- Não há `.mcp.json` na raiz para conexão compartilhável.
- A documentação de ferramentas ainda precisa ser alinhada com o time.

## Próximos passos

1. Confirmar quais ferramentas o time usa para gestão, documentação, observabilidade e comunicação.
2. Avaliar se vale conectar um MCP de leitura antes do `/kickoff` para embasar `vision`, `context-map` e `roadmap`.
3. Se aprovado, gerar `.mcp.json` com placeholders e conectar as contas reais via `claude mcp add`.
4. Rodar `/integracoes` novamente para validar a conta/workspace e atualizar este documento.
5. Depois de validado, usar o MCP no fluxo de escrita: spec aprovada → issue no Jira/Linear; vision/roadmap → publicar no Notion/Confluence; ADR → comentar no PR do GitHub/GitLab.
