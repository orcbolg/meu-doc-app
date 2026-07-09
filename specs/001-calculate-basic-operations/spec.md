---
name: spec
description: Contrato da feature de calculadora básica.
alwaysApply: true
---

# Spec — Calculadora Básica

> **Fonte da verdade.** Status: rascunho | em review | aprovado | implementado
> Os critérios de aceite são o contrato com o negócio, o oráculo de teste e o prompt para implementação.

## Resumo

A feature adiciona a calculadora básica do CalcMaster com operações aritméticas, histórico local de 3 cálculos, alternância de tema, suporte a teclado físico e interface responsiva.

## Critérios de aceite

> Formato Given/When/Then. Cada critério deve ser testável e não-ambíguo.

### AC-1: Display mostra números e operação atual

- **Dado** que o usuário digita números ou operadores
- **Quando** o estado da calculadora muda
- **Então** o `Display` mostra o valor atual e a operação em andamento, por exemplo `23 + 45`

### AC-2: Botões numéricos e ponto decimal estão disponíveis

- **Dado** a calculadora exibida
- **Quando** o usuário interage com o `Keypad`
- **Então** os botões `0-9` e `.` estão visíveis e são clicáveis

### AC-3: Operadores básicos estão disponíveis

- **Dado** a calculadora exibida
- **Quando** o usuário interage com o `Keypad`
- **Então** os operadores `+`, `-`, `×` e `÷` estão visíveis e funcionam

### AC-4: Igual (=) e limpar (C) existem e funcionam

- **Dado** uma entrada em progresso
- **Quando** o usuário clica em `=` ou `C`
- **Então** `=` calcula o resultado e `C` limpa o estado atual

### AC-5: Divisão por zero exibe erro

- **Dado** que o usuário tenta dividir por zero
- **Quando** ele pressiona `=` após inserir `÷ 0`
- **Então** o `Display` mostra `Erro` e o estado de cálculo passa para `error`

### AC-6: Limite de 10 dígitos por número

- **Dado** que o usuário digita um número
- **Quando** ele atinge 10 dígitos
- **Então** não é possível inserir mais dígitos adicionais nesse número

### AC-7: Histórico dos últimos 3 cálculos

- **Dado** que o usuário completou cálculos anteriores
- **Quando** ele abre a calculadora
- **Então** o `History` mostra os últimos 3 cálculos concluídos, do mais recente ao mais antigo

### AC-8: Alternância de Dark/Light mode

- **Dado** a calculadora aberta
- **Quando** o usuário usa o `ThemeToggle`
- **Então** o tema muda entre claro e escuro imediatamente e a interface permanece legível

### AC-9: Suporte a teclado físico

- **Dado** um teclado conectado
- **Quando** o usuário digita `0-9`, `.`, `+`, `-`, `*`, `/`, `Enter` ou `Backspace`
- **Então** a calculadora responde equivalendo esses comandos a botões visuais correspondentes

### AC-10: Layout responsivo

- **Dado** um dispositivo desktop ou mobile
- **Quando** o usuário redimensiona a janela ou usa em tela menor
- **Então** a interface se ajusta e os botões permanecem usáveis sem rolagem horizontal

## Estados da UI

- **idle:** aguardando entrada ou operação; display mostra valor atual ou 0
- **success:** cálculo concluído com resultado válido; display mostra o resultado
- **error:** cálculo inválido (por exemplo, divisão por zero); display mostra `Erro`

## Tipos TypeScript necessários

- `CalculatorState`: representa `currentValue`, `previousValue`, `operation`, `history`, `theme`, `uiState`
- `Operation`: `+ | - | '×' | '÷'`

## Componentes React que serão criados

- `Calculator.tsx` (container principal)
- `Display.tsx`
- `Keypad.tsx`
- `History.tsx`
- `ThemeToggle.tsx`

## Casos de borda e erros

- Inserção de múltiplos pontos decimais deve ser ignorada no número atual
- Zerar após `Erro` deve reiniciar o estado para `idle`
- Operações encadeadas devem usar o resultado anterior como entrada quando apropriado

## Fora de escopo

- cálculos científicos (seno, cosseno, etc.)
- gráficos
- salvar histórico em banco de dados
- login/autenticação
- compartilhar cálculos

## Rastreabilidade

- Product: `./product.md`
- Design: não aplicável para tier trivial/core
- Domínio: não aplicável para tier trivial/core
- ADRs relacionados: nenhum
