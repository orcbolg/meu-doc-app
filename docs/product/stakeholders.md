---
name: stakeholders
description: Mapa de stakeholders — quem influencia ou é impactado pelo produto.
alwaysApply: false
---

# Mapa de Stakeholders

> Quem tem interesse ou influência no produto. Define quem engajar de perto vs manter informado.

## Stakeholders

| Stakeholder   | Papel                        | Interesse (o que quer)                  | Influência | Como engajar                                |
| ------------- | ---------------------------- | --------------------------------------- | ---------- | ------------------------------------------- |
| Usuário final | Consumidor do produto        | cálculos rápidos e confiáveis           | alto       | feedback rápido via protótipo / testes      |
| Product owner | dono do produto              | lançamento rápido e experiência simples | alto       | reuniões semanais / revisão de backlog      |
| Designer UX   | responsável pela usabilidade | interface clara e acessível             | médio      | validação de design e testes de usabilidade |
| Desenvolvedor | constrói a solução           | código limpo, offline e responsivo      | alto       | refinamento técnico / revisões de PR        |

## Matriz interesse × influência

> Posicione cada stakeholder para decidir o nível de engajamento.

```
Influência ▲
     alta │  manter satisfeito   │  gerenciar de perto
          │──────────────────────┼──────────────────────
    baixa │  monitorar           │  manter informado
          └──────────────────────┴──────────────────────►
                 baixo          Interesse          alto
```

## Personas-chave (resumo)

> Quem de fato usa o produto. Detalhe vive em `vision.md`.

- Estudante — precisa de cálculos rápidos para tarefas e provas.
- Profissional de escritório — precisa de cálculo leve no browser para tarefas do dia a dia.
- Usuário mobile — precisa de calculadora responsiva com botões grandes.
