---
description: Lista os checkpoints existentes do projeto com nome, data, número de arquivos e tamanho. Use para saber quais versão concluídas estão salvas.
---

# Blaze — listar checkpoints

1. Verifique `BLAZE/checkpoints/`. Se não existir, responda em 1 linha: "nenhum checkpoint neste projeto".
2. Para cada subpasta, leia `manifest.json` e mostre: nome, `createdAt`, quantidade de arquivos, tamanho total.
3. Ordene do mais recente para o mais antigo.
4. Não modifique nada. Não restaure.

Se o usuário quiser restaurar, use `/blaze:restore <nome>` — restauração exige confirmação e backup do estado atual.


