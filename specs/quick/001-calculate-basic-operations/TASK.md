---
name: quick-task
description: Trilha leve (tier trivial). Use para tarefa pequena com rastro.
alwaysApply: false
---

# Quick Task — 001-calculate-basic-operations

> **Trilha leve** (tier Trivial: ≤3 arquivos, sem decisão). Deixa rastro sem a esteira completa.
> ⚠️ Se ao listar os passos passar de ~5, ou surgir dependência/decisão difícil de reverter,
> **suba de tier**: crie `specs/NNNN-<nome>/` com `spec.md` + `tasks.md`.

- **O quê:** implementar a funcionalidade básica de calculadora do CalcMaster com operações aritméticas, histórico de 3 cálculos, suporte a teclado e modos claro/escuro.
- **Por quê / origem:** item central do MVP de CalcMaster definido no kickoff.
- **Passos:**
  - [ ] implementar as operações matemáticas básicas (soma, subtração, multiplicação, divisão)
  - [ ] adicionar o histórico local dos últimos 3 cálculos
  - [ ] suportar entrada via teclado físico e exploração de botões grandes na UI
  - [ ] habilitar dark mode / light mode e garantir responsividade básica
- **Gate:** `npm run build` (garante que a aplicação compila e está pronta para testes posteriores)
