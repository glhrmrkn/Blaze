---
description: Cria um checkpoint manual (versão concluída) do estado atual do projeto. Use quando o usuário pedir para salvar o estado, marcar uma versão ou antes de uma operação de risco.
---

# Blaze — checkpoint

O texto digitado pelo usuário depois deste comando é o **nome** do checkpoint. Se não houver nome, propose um curto em kebab-case e confirme antes de criar.

Execute a skill `blaze:blaze-checkpoint` completa:

1. Leia `BLAZE/LOG.md` desde o último checkpoint e liste os arquivos tocados.
2. Copie esses arquivos para `BLAZE/checkpoints/<nome>/` e grave `manifest.json` (nome, data, tarefa, resumo, arquivos com tamanho).
3. Feche a checklist em `BLAZE/STATE.md` (marque o concluído, limpe o resto).
4. Escreva 1 entrada no `CHANGELOG.md` do projeto.
5. Responda: **versão**, **arquivos**, **checklist fechada**.

Não crie checkpoint automaticamente. Não inclua build, binários, `node_modules` nem segredos. Não faça checkpoint de trabalho pela metade.

Detalhe completo: skill `blaze:blaze-checkpoint`.


