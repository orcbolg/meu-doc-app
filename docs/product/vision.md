---
name: vision
description: Visão do produto — problema, personas, North Star.
alwaysApply: true
---

# Visão do Produto — CalcMaster

> Gerado no kickoff (Lean Inception). Documento vivo: revisar a cada pivô relevante.

## Elevator pitch

> Para **qualquer pessoa que precise de cálculos rápidos no navegador**, o **CalcMaster** é uma
> **calculadora web moderna** que entrega **operações básicas confiáveis com interface intuitiva,
> histórico rápido e modo escuro/claro**. Diferente de **calculadoras científicas e apps pesados**,
> o CalcMaster foca em **velocidade, simplicidade e usabilidade móvel sem exigir login**.

## O produto É / NÃO É / FAZ / NÃO FAZ

| É                          | NÃO É                         |
| -------------------------- | ----------------------------- |
| uma calculadora web rápida | uma calculadora científica    |
| responsivo e acessível     | uma plataforma de gráficos    |
| offline-first no navegador | um app com login/autenticação |

| FAZ                                      | NÃO FAZ                                               |
| ---------------------------------------- | ----------------------------------------------------- |
| soma, subtração, multiplicação e divisão | cálculos trigonométricos, estatísticos ou financeiros |
| captura o último histórico de 3 cálculos | salvar histórico em banco de dados                    |
| alterna entre dark mode e light mode     | compartilhar cálculos em redes sociais                |

## Personas

| Persona                    | Quem é / contexto                                  | Dor principal                             | O que espera do produto              |
| -------------------------- | -------------------------------------------------- | ----------------------------------------- | ------------------------------------ |
| Estudante                  | precisa de cálculos rápidos para tarefas e provas  | perder tempo com apps lentos ou complexos | operação simples e resposta imediata |
| Profissional de escritório | calcula valores rápidos no navegador durante o dia | acessar uma calculadora sem instalar nada | interface clara e teclado amigável   |
| Usuário mobile             | faz cálculos rápidos em trânsito ou no celular     | teclas pequenas e interface confusa       | botões grandes e modo responsivo     |

## North Star / objetivo

- **North Star metric:** número de cálculos completados por sessão de usuário.
- **Baseline → Alvo:** 0 → 200 cálculos/dia em 3 meses para o MVP inicial.
- **Objetivos de negócio:** entregar uma experiência de cálculo web leve, intuitiva e confiável que funcione offline.

## Premissas e hipóteses a validar

- [ ] Usuários preferem usar uma calculadora simples no browser quando ela oferece histórico rápido, modo escuro e responsividade.
- [ ] Botões grandes e suporte a teclado reduzem erros de entrada em mobile e desktop.
- [ ] Offline sem backend é suficiente para o uso inicial proposto.
