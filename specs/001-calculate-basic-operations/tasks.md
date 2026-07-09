---
name: tasks
description: Decomposição e gates da feature de calculadora básica.
alwaysApply: false
---

# Tasks — Calculadora Básica

> Decomposição da implementação. Cada task **mapeia para um ou mais `AC-N`** e tem um gate executável.

## Plano

| #   | Task                                                   | Cobre AC                           | Depende de | Gate (comando)                  | Status |
| --- | ------------------------------------------------------ | ---------------------------------- | ---------- | ------------------------------- | ------ |
| 1   | Criar o hook `useCalculator.ts` com a lógica de estado | AC-1, AC-3, AC-4, AC-5, AC-6, AC-9 | —          | `npm run test -- useCalculator` | todo   |
| 2   | Implementar `Calculator.tsx` como container principal  | AC-1, AC-8, AC-10                  | 1          | `npm run test -- Calculator`    | todo   |
| 3   | Criar o componente `Display.tsx`                       | AC-1, AC-5                         | 1          | `npm run test -- Display`       | todo   |
| 4   | Criar o componente `Keypad.tsx`                        | AC-2, AC-3, AC-4, AC-6, AC-9       | 1          | `npm run test -- Keypad`        | todo   |
| 5   | Criar o componente `History.tsx`                       | AC-7                               | 1          | `npm run test -- History`       | todo   |
| 6   | Criar o componente `ThemeToggle.tsx`                   | AC-8                               | 2          | `npm run test -- ThemeToggle`   | todo   |
| 7   | Adicionar suporte a teclado físico na aplicação        | AC-9                               | 4          | `npm run test -- keyboard`      | todo   |
| 8   | Garantir layout responsivo e usabilidade mobile        | AC-10                              | 2,4        | `npm run test -- responsive`    | todo   |
| 9   | Integrar histórico de 3 cálculos no `History`          | AC-7                               | 5          | `npm run test -- history`       | todo   |

## Plano de teste

- Unidade: lógica do hook `useCalculator.ts`, limites de dígitos, divisão por zero, estados de UI
- Integração: container `Calculator.tsx` com `Display`, `Keypad`, `History` e `ThemeToggle`
- Aceite: comportamentos por `AC-N` em testes de interface

## Divergências (SPEC_DEVIATION)

- [ ] <task # · motivo · resolução: corrigir código OU atualizar spec/ADR>

## Checklist de Definition of Done

- [ ] Todos os AC verdes **pelo gate executável** (não por inspeção)
- [ ] Nenhum `SPEC_DEVIATION` pendente
- [ ] ADRs de decisões difíceis de reverter registrados, se houver
- [ ] Glossário / context-map atualizados se mudarem
- [ ] Spec reflete o que foi construído
- [ ] `docs/STATE.md` atualizado (próximo passo)
