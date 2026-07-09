---
name: ADR-0004
description: Decisão sobre infraestrutura e modelo de deploy do CalcMaster.
alwaysApply: false
---

# ADR-0004: Infraestrutura e deploy do CalcMaster

- **Status:** aceito
- **Data:** <YYYY-MM-DD>
- **Decisores:** time do projeto

## Contexto

O CalcMaster é um frontend estático sem backend de dados.
O objetivo inicial é reduzir o tempo de lançamento e manter a infraestrutura simples.

## Decisão

Hospedar como aplicação estática em um provedor de static hosting (como GitHub Pages, Netlify ou Vercel).
O fluxo de deploy será build estática após merge e publicação contínua.

## Consequências

- **+** Deploy de baixo custo e fácil de configurar.
- **+** Sem necessidade de backend nem gerenciamento de servidores.
- **−** Limitado a funcionalidades client-side; não suporta processamento server-side.
- **−** Offline e persistência local dependem do browser, não de backend.
