---
name: context-map
description: Bounded contexts e relações. Puxe ao modelar ou cruzar contextos.
alwaysApply: false
---

# Context Map

> Visão DDD estratégica: os bounded contexts do sistema e como se relacionam.
> Atualize quando uma feature cria/move fronteiras. Combine com diagramas C4 se útil.

## Bounded Contexts

| Contexto           | Subdomínio (core/supporting/generic) | Responsabilidade                                                        | Dono |
| ------------------ | ------------------------------------ | ----------------------------------------------------------------------- | ---- |
| Calc UI            | core                                 | interface de usuário, entrada de dados e apresentação de resultados     | time |
| Calculation Engine | core                                 | validação e execução de operações matemáticas básicas e histórico local | time |
| Persistence local  | supporting                           | armazenamento offline e persistência de histórico no navegador          | time |

## Relações entre contextos

> Padrões de integração DDD: Customer/Supplier, Conformist, Anti-Corruption Layer (ACL),
> Shared Kernel, Open Host Service, Published Language.

```
[Calc UI] ──(Customer/Supplier)──► [Calculation Engine]
[Calculation Engine] ──(Shared Kernel)──► [Persistence local]
```

| Upstream           | Downstream         | Padrão            | Por quê                                                       |
| ------------------ | ------------------ | ----------------- | ------------------------------------------------------------- |
| Calc UI            | Calculation Engine | Customer/Supplier | A UI consome cálculos e histórico do engine                   |
| Calculation Engine | Persistence local  | Shared Kernel     | O engine e o armazenamento compartilham o modelo de histórico |

## Diagramas

Os diagramas de arquitetura de alto nível (contexto C4, containers, mapa de contextos) ficam em
[`diagrams.md`](./diagrams.md) — gere/atualize com a skill `/diagramar`.
