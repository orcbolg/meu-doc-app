---
name: architecture-overview
description: Arquitetura do sistema nos 5 eixos + segurança e operacional. Puxe ao trabalhar em arquitetura, infra, qualidade, observabilidade ou segurança.
alwaysApply: false
---

# Arquitetura do sistema

> Visão **consolidada** do sistema pelos 5 eixos (+ segurança e operacional). Cada seção é um
> **resumo curto + link** para o detalhe (ADRs, context-map, diagrams, TESTING). Gerado/atualizado
> no `/kickoff`. **Mantenha enxuto** — o detalhe vive nos docs linkados, aqui é o mapa.

## 1. Tech stack

- Linguagem: TypeScript
- Framework: React com Vite
- Gerência de pacotes: npm
- Alvo: navegadores modernos com suporte a PWA e offline
- Decisão: [ADR-0002](adr/0002-tech-stack.md)

## 2. Arquitetura base

- Estilo: monolito modular de frontend com camadas de apresentação e domínio leve
- Camadas DDD sugeridas: `interfaces` (UI), `application` (orquestração), `domain` (lógica de cálculo), `infrastructure` (offline/local)
- Bounded contexts iniciais: `Calc UI`, `Calculation Engine`, `Persistence local`
- Mapa de contextos: [context-map.md](context-map.md) · Diagramas: [diagrams.md](diagrams.md)
- Decisão: [ADR-0003](adr/0003-estilo-de-arquitetura.md)

## 3. Infra

- Deploy inicial: static hosting para frontend (GitHub Pages, Netlify ou Vercel)
- Ambientes: `dev` local e `prod` estático
- Modelo de deploy: build estática e publicação de assets
- Decisão: [ADR-0004](adr/0004-infra-e-deploy.md) · Operacional: ver seção 7.

## 4. Qualidade

- Estratégia de testes: unidade para domínio e componentes, integração leve de UI, testes manuais de offline.
- Cobertura mínima: definir no `TESTING.md` como meta inicial (ex.: 80% nas camadas críticas).
- Lint/format: ESLint + TypeScript + Vite
- Análise estática: type-check obrigatório, complexidade baixa, SAST manual via dependabot e revisão de dependências.
- Política de review: PRs com definição de escopo clara e checklist de DoD.
- Comandos e gates: [TESTING.md](../engineering/TESTING.md)

## 5. Observabilidade

- Logs de cliente para erros de UI e falhas de cálculo previsíveis
- Métricas iniciais: número de cálculos executados, uso de modo escuro, sucesso de carregamento offline
- Alertas: falhas de build/CI e regressões de teste
- Decisão: [ADR-0005](adr/0005-observabilidade.md)

## 6. Segurança

- Sem login/autenticação.
- Sem armazenamento de dados sensíveis.
- Uso de PWA/offline local sem backend externo reduz exposição de dados.

## 7. Operacional

- Deploy contínuo via repositório e pipeline estática.
- Rollback: reverter para build anterior no host estático.
- Monitoramento: validação de build e testes em PR.
- Runbook: revisar e corrigir regressões de cálculo antes de merge.
