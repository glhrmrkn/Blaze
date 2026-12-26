---
name: blaze-checkpoint
description: Checkpoint manual do Blaze — snapshot nomeado de uma versão concluída. Use somente quando o usuário pedir explicitamente ("cria checkpoint", "salva esse estado", "/blaze:checkpoint nome") ou antes de uma operação de risco (migração, refactor grande, deploy). Não roda sozinho: 100% manual. Também cobre listar e restaurar checkpoints.
---

# Blaze — checkpoint (versões concluídas, 100% manual)

**Regra fechada:** só via comando explícito, só em versão concluída, só quando o usuário pedir. **Nada automático.** Nenhum hook grava snapshot sozinho.

Motivo: snapshot automático cria ruído (diferenças irrelevantes, states intermediários) e treina o agente a ignorar o que importa. O checkpoint é um marcador de "aqui termina uma versão".

## O que o comando faz (sequência)

1. Ler o `LOG.md` da sessão (`BLAZE/LOG.md`) → listar os arquivos tocados desde o último checkpoint.
2. Copiar esses arquivos para `BLAZE/checkpoints/<nome>/` + gravar `manifest.json` (data, tarefa, descrição do que foi concluído, lista de arquivos, tamanho).
3. Fechar a checklist no `STATE.md` (marcar o concluído, limpar o resto).
4. Escrever 1 entrada no `CHANGELOG.md` do projeto.
5. Responder o resumo: **versão**, **arquivos**, **checklist fechada**.

## Formato do manifest

```json
{
  "name": "auth-v2",
  "createdAt": "2026-01-01T12:00:00.000Z",
  "task": "Trocar sessão por token JWT",
  "summary": "Login migrado para JWT; middleware de expiração aplicado",
  "files": [
    { "path": "src/auth.ts", "bytes": 2048 }
  ]
}
```

## Restauração

- Comando explícito, **confirmação sempre** (usar `AskUserQuestion`).
- So restaura arquivo listado no `manifest.json`.
- **Backup do estado atual antes** de sobrescrever (copiar para `BLAZE/checkpoints/<nome>.pre-restore-<data>/`).
- Falha em arquivo ausente: avisar e continuar com os demais, sem abortar tudo.

## Listagem

`/blaze:checkpoints` lista nome, data, número de arquivos e tamanho. Poda e manual.

## Limites

- Não versionar binários, build, `node_modules` ou credenciais.
- Não fazer checkpoint de trabalho pela metade ("version concluída").
- Segredo nunca entra no snapshot: referenciar o arquivo, não o conteúdo do segredo.

## Checklist

- [ ] Usuário pediu explicitamente?
- [ ] A versão está concluída (testes verdes)?
- [ ] Manifest com data, tarefa e lista de arquivos?
- [ ] Backup antes de restaurar?
- [ ] Resposta com versão, arquivos e checklist fechada?


