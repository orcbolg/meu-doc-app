---
name: ADR-0003
description: Decisão sobre o estilo de arquitetura inicial do CalcMaster.
alwaysApply: false
---

# ADR-0003: Estilo de arquitetura do CalcMaster

- **Status:** aceito
- **Data:** <YYYY-MM-DD>
- **Decisores:** time do projeto

## Contexto

O produto é um MVP de calculadora web com funcionalidades básicas e offline-first.
A simplicidade e a velocidade de entrega são mais importantes que a separação em microsserviços.

## Decisão

Adotar uma arquitetura de frontend monolítico modular com camadas inspiradas em DDD:

- `interfaces` para UI e interação
- `application` para orquestração e casos de uso
- `domain` para lógica de cálculo
- `infrastructure` para persistência local e offline

## Consequências

- **+** Baixa complexidade de integração e rápido ciclo de desenvolvimento.
- **+** Facilita testes de unidade e composição local.
- **−** Menos escalável para dividir em serviços independentes no futuro.
- **−** A separação de camadas deve ser claramente mantida para evitar código espaguete.
