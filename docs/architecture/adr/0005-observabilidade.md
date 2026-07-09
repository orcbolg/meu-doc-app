---
name: ADR-0005
description: Decisão sobre observabilidade e métricas iniciais do CalcMaster.
alwaysApply: false
---

# ADR-0005: Observabilidade inicial do CalcMaster

- **Status:** aceito
- **Data:** <YYYY-MM-DD>
- **Decisores:** time do projeto

## Contexto

Como aplicação frontend estática, o CalcMaster não tem infraestrutura de observabilidade server-side.
Ainda assim, é importante capturar falhas de uso e validar hipóteses de produto.

## Decisão

Adotar observabilidade de cliente leve:

- logs de erro de UI e falhas de cálculo previsíveis
- métricas de uso local, como cálculos executados e ativação de modo escuro
- alertas iniciais via CI/build para regressões

## Consequências

- **+** Possibilita detectar problemas críticos no fluxo de cálculo.
- **+** Mantém a arquitetura simples sem serviços de monitoramento complexos.
- **−** Não oferece visibilidade completa de uso em produção sem integração extra.
- **−** Métricas client-side exigem cuidado com privacidade e desempenho.
