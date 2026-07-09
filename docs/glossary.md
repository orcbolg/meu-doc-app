---
name: glossary
description: Linguagem ubíqua. Puxe ao nomear, modelar domínio ou escrever specs.
alwaysApply: false
---

# Glossário — Linguagem Ubíqua

> A fonte única do vocabulário do sistema. O mesmo termo aparece aqui, na spec e no código.
> Termo novo introduzido por uma feature → adicione no mesmo PR. Sem sinônimos.

| Termo         | Definição                                                             | NÃO confundir com | Contexto (bounded context) |
| ------------- | --------------------------------------------------------------------- | ----------------- | -------------------------- |
| CalcMaster    | Calculadora web moderna com operações básicas e histórico local       | app               | Produto                    |
| Dark mode     | Tema de interface com cores escuras para uso noturno                  | modo claro        | UI                         |
| History       | registro local dos últimos 3 cálculos executados na sessão            | banco de dados    | Persistence local          |
| Light mode    | Tema de interface com cores claras para uso diurno                    | dark mode         | UI                         |
| Offline-first | Aplicação que mantém funcionalidade básica mesmo sem conexão          | backend           | Infra / Persistence local  |
| Persona       | perfil representativo de usuário final para guiar decisões de produto | usuário real      | Produto                    |
| MVP           | menor produto viável que valida a hipótese principal                  | protótipo         | Produto                    |

<!-- Mantenha em ordem alfabética. Cada linha deve ter um dono mental claro. -->
