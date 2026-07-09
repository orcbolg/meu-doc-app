---
name: roadmap
description: Prioridades atuais em horizontes Now/Next/Later.
alwaysApply: true
---

# Roadmap — CalcMaster

> Plano incremental para implementar com o time.

## Objetivo do roadmap

Entregar o MVP de CalcMaster em um ciclo curto, focando em usabilidade básica, suporte a teclado e experiência responsiva sem backend.

## Horizontes

> Now / Next / Later evita a falsa precisão de datas distantes. Datas só no "Agora".

### 🟢 Agora (este ciclo)

| #   | Item                                                         | Valor | Esforço | Dono | Depende de       | Pronto quando                                    |
| --- | ------------------------------------------------------------ | ----- | ------- | ---- | ---------------- | ------------------------------------------------ |
| 1   | Implentar operações de cálculo básicas e interface de botões | alto  | baixo   | dev  | —                | usuário consegue calcular rápido                 |
| 2   | Adicionar histórico dos últimos 3 cálculos                   | médio | baixo   | dev  | cálculo básico   | histórico exibe 3 entradas e persiste no reload  |
| 3   | Implementar dark mode / light mode e responsividade          | médio | médio   | dev  | interface básica | o app funciona bem em mobile e desktop           |
| 4   | Habilitar funcionamento offline no navegador                 | médio | médio   | dev  | assets estáticos | app opera sem conexão após primeiro carregamento |

### 🟡 Próximo

| #   | Item                                                     | Valor | Esforço | Dono | Depende de           |
| --- | -------------------------------------------------------- | ----- | ------- | ---- | -------------------- |
| 1   | Suporte a teclado físico completo e atalhos              | alto  | médio   | dev  | interface básica     |
| 2   | Melhorias de acessibilidade (leitor de tela, foco claro) | médio | médio   | dev  | interface finalizada |

### ⚪ Depois (hipóteses / a validar)

| #   | Item                                | Por que esperar                    |
| --- | ----------------------------------- | ---------------------------------- |
| 1   | Temas personalizados                | aguardar uso inicial do light/dark |
| 2   | Exportar histórico como texto local | validar necessidade dos usuários   |
| 3   | Widgets ou PWA install prompt       | avaliar aceitação do app offline   |

## Como rodar com o time

- **Cadência de revisão do roadmap:** a cada 2 semanas.
- **Quem decide prioridade:** product owner.
- **Definition of Ready/Done:** ver `README.md`.
