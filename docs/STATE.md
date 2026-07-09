---
name: STATE
description: Memória de trabalho volátil — onde paramos, próximo passo, bloqueios.
alwaysApply: true
---

# STATE — Memória viva do projeto

> Memória de trabalho **entre sessões** (humanos e agentes). É **volátil**: atualizada o tempo
> todo. Diferente do **ADR** (decisão durável e imutável). Decisão estrutural → ADR; estado do
> trabalho → aqui. Atualize ao **pausar/encerrar**; leia ao **retomar**. Use a skill `/handoff`.

**Última atualização:** 2026-07-09 por GitHub Copilot

## Em andamento / próximo passo

> O que está aberto agora e a **próxima ação concreta** (não "continuar a feature" — diga o passo).

- Feature ativa: `specs/001-calculate-basic-operations/` — Calculadora Básica
- Próximo passo: implementar `Calculator.tsx` como container principal e criar `Display.tsx`

## Decisões recentes

> Resumo cronológico. Se for difícil de reverter, vire um ADR e linke aqui.

- 2026-07-09: implementado o hook `useCalculator.ts` para a lógica de estado da calculadora

## Bloqueios

- [ ] <o que trava · quem/como destrava · desde quando>

## Ideias adiadas / backlog técnico

- <ideia → quando reconsiderar (qual gatilho)>

## Todos soltos

- [ ] <tarefa que não cabe ainda numa spec>
