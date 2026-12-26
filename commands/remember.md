---
description: Memória do projeto (STATE, LOG, MAP, COMMANDS). Use para registrar uma decisão, inicializar a memória do projeto, atualizar o estado no fim de uma tarefa ou recuperar o estado de uma sessão anterior.
---

# Blaze — memória

O texto digitado pelo usuário depois deste comando é o argumento. Trate os casos abaixo.

## Sem argumento (`/blaze:remember`)

1. Se `BLAZE/STATE.md` existir: devolva o estado atual em até 15 linhas — tarefa, próximo passo, decisões com motivo, comandos que funcionam, armadilhas. Não varra o repo.
2. Se não existir: pergunte se quer inicializar a memória (`/blaze:remember init`) ou se só queria registrar algo.

## `init`

Crie `BLAZE/` com:
- `STATE.md` a partir do modelo em `skills/blaze-memory/references/STATE.md`, preenchendo "Estado atual" com o que for dedutível do projeto (sem inventar) e as pastas de topo em `MAP.md`.
- `LOG.md`, `MAP.md` e `COMMANDS.md` a partir dos modelos correspondentes.

Não preencha `Decisões e motivo` com suposição. Deixe vazio até haver decisão real.

## Texto livre (`/blaze:remember <texto>`)

1. Classifique: **decisão**, **estado**, **armadilha**, **comando** ou **nota**.
2. `decisão` -> `STATE.md` seção "Decisões e motivo", com data e motivo.
3. `estado` -> `STATE.md` seção "Estado atual".
4. `armadilha` -> `STATE.md` seção "Armadilhas".
5. `comando` -> `COMMANDS.md` (o que faz, efeito colateral, quando usar).
6. `nota` -> `LOG.md`, uma linha.
7. Responda em 1 linha o que foi gravado e onde.

Regras: nunca grave segredo, token, senha ou conteúdo de `.env` — referencie o arquivo, não o valor. `STATE.md` tem limite de 60 linhas; se estourar, corte o que não foi decidido. Se a nota contradizer uma decisão existente, avise antes de sobrescrever.

Detalhe completo: skill `blaze:blaze-memory`.


