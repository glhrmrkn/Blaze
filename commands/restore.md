---
description: Restaura um checkpoint (versão concluída) do projeto. Use somente quando o usuário pedir explicitamente a restauração de um checkpoint nomeado.
---

# Blaze — restaurar checkpoint

O texto digitado pelo usuário depois deste comando é o **nome** do checkpoint a restaurar.

1. Leia `BLAZE/checkpoints/<nome>/manifest.json`. Se não existir, pare e diga que o checkpoint não existe (liste os disponíveis com `/blaze:checkpoints`).
2. Mostre o que será restaurado: lista de arquivos e o que será sobrescrito.
3. **Confirmação obrigatória** com `AskUserQuestion` antes de qualquer escrita.
4. **Backup antes**: copie os arquivos que serão sobrescritos para `BLAZE/checkpoints/<nome>.pre-restore-<data>/`.
5. Restaure **somente** os arquivos listados no manifest.
6. Se um arquivo faltar, avise e continue com os demais.
7. Registre a restauração em `BLAZE/LOG.md` e responda em até 5 linhas: o que foi restaurado, o que não pode ser restaurado, onde está o backup.

Não restaure fora do manifest. Não apague o backup.


