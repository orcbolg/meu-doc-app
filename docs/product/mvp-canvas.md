---
name: mvp-canvas
description: Canvas do MVP. Puxe na descoberta e priorização do MVP.
alwaysApply: false
---

# MVP Canvas — CalcMaster

> Lean Inception (Paulo Caroli). O MVP é a menor coisa que gera aprendizado validado, não a versão "pequena" do produto final.

## 1. Proposta do MVP (visão)

Uma calculadora web moderna que oferece operações básicas rápidas com interface intuitiva, histórico de 3 cálculos e modo escuro/claro para uso no navegador.

## 2. Personas e segmentos do MVP

- Estudante
- Profissional de escritório
- Usuário mobile

## 3. Jornadas

- Cálculo rápido no navegador
- Continuar trabalhando em desktop ou mobile

## 4. Funcionalidades (sequenciadas)

| #   | Funcionalidade                         | Valor | Esforço | Entra no MVP? |
| --- | -------------------------------------- | ----- | ------- | ------------- |
| 1   | Operações matemáticas básicas          | alto  | baixo   | sim           |
| 2   | Interface intuitiva com botões grandes | alto  | baixo   | sim           |
| 3   | Suporte a teclado físico               | alto  | médio   | sim           |
| 4   | Histórico dos últimos 3 cálculos       | médio | baixo   | sim           |
| 5   | Dark mode / light mode                 | médio | baixo   | sim           |
| 6   | Responsividade mobile/desktop          | alto  | médio   | sim           |
| 7   | Funcionar offline                      | médio | médio   | sim           |

## 5. Resultado esperado / como validar

- O usuário consegue completar um cálculo básico em menos de 10 segundos.
- O histórico mostra os últimos 3 cálculos sem perder o estado ao recarregar a página.
- O modo escuro e claro estão disponíveis e a interface permanece legível no desktop e mobile.

## 6. Custo e cronograma

- Estimativa: 3-5 dias de desenvolvimento para o MVP básico.
- Janela de tempo: primeiro ciclo de 1 a 2 semanas.

## 7. Hipóteses e aprendizados

| Hipótese                                                                                                    | Como medir                                          | Resultado     |
| ----------------------------------------------------------------------------------------------------------- | --------------------------------------------------- | ------------- |
| Usuários preferem usar uma calculadora simples no browser quando ela oferece histórico rápido e modo escuro | validação com protótipo e testes de usabilidade     | <a preencher> |
| Offline sem backend é suficiente para o uso inicial                                                         | testes de navegação offline e funcionalidade no PWA | <a preencher> |
