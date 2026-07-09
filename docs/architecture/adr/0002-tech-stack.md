---
name: ADR-0002
description: Decisão sobre a stack técnica inicial do CalcMaster.
alwaysApply: false
---

# ADR-0002: Escolha da tech stack do CalcMaster

- **Status:** aceito
- **Data:** <YYYY-MM-DD>
- **Decisores:** time do projeto

## Contexto

O CalcMaster é uma calculadora web moderna com foco em usabilidade, responsividade e funcionamento offline.
Precisamos de uma stack capaz de entregar uma interface leve, rápido tempo de desenvolvimento e suporte a PWA.

## Decisão

Usar **TypeScript** e **React** com **Vite** como bundler/build tool, gerenciado por **npm**.
A aplicação será uma SPA estática hospedada em static hosting com suporte a PWA/offline.

## Consequências

- **+** Desenvolvimento rápido em frontend com tipagem segura.
- **+** Ecossistema maduro e compatível com ferramentas de lint, testes e deploy estático.
- **+** Build leve e tempo de recarga rápidos.
- **−** Não é a melhor escolha para lógica server-side complexa, mas o projeto não demanda isso.
- **−** Dependência em browser moderno para recursos de PWA e módulos ES.
