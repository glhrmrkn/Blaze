---
name: blaze-memory
description: Memória persistente por projeto do Blaze (STATE, LOG, MAP, COMMANDS). Use antes de re-auditar um repositório, ao retomar trabalho em outra sessão, ao perguntar "onde paramos", "o que já foi feito", "qual o comando de teste", e ao fim de uma tarefa para registrar o estado. Read-first: leia BLAZE/STATE.md e BLAZE/MAP.md antes de varrer o repo.
---

# Blaze — memória por projeto

**O que e:** protocolo de memória do Blaze. Responde "o que foi feito, onde está, onde parou, onde deu erro" sem re-varrer o repo.

**Onde fica:** `<projeto>/BLAZE/` — `STATE.md`, `LOG.md`, `MAP.md`, `COMMANDS.md`, `checkpoints/`.

## Contrato (obrigatório, nesta ordem)

1. **read-first.** Antes de qualquer varredura, ler `<projeto>/BLAZE/STATE.md` e `<projeto>/BLAZE/MAP.md` (se existirem). O que já está la não se re-descobre.
2. **verify-only-if-stale.** Responda da memória. Re-audite **só** a entrada cujo `mtime`/SHA registrado divergir do arquivo real. Entrada igual = confia.
3. **Estrutura para ferramenta de busca.** Para "onde fica / quem chama / como flui", use Grep/Glob/Agent em vez de leitura manual. O `MAP.md` guarda semântica (comandos, decisões, convenções), não árvore de arquivos.

## Ciclo

```
início  -> ler STATE + MAP (+ busca estrutural quando precisar)
durante -> trabalhar normal; o LOG registra ações relevantes
fim    -> atualizar STATE (status, checklist, erro, next, decisões, <= 60 linhas) + anexar LOG
```

## Bootstrap

- **Lazy (padrão):** a pasta `BLAZE/` e o esqueleto de `STATE.md` são criados na primeira ação de escrita da sessão. Sem atrito.
- **Explícito:** `/blaze:remember init` cria a pasta + `STATE.md` + `MAP.md` inicializado com as pastas de topo do projeto. Vence o lazy (só preenche o que falta).

## Conteúdo dos arquivos

| Arquivo | Papel | Limite |
|---|---|---|
| `STATE.md` | decisões e motivo, estado atual, comandos que funcionam, armadilhas, próximos passos | <= 60 linhas |
| `LOG.md` | append-only, uma linha por ação relevante (`[write]` / `[edit]` / `[bash]`) | rotação ~30KB, mantém a cauda |
| `MAP.md` | mapa semântico: convenções de caminho, comandos do projeto, decisões de arquitetura, fingerprint por entrada | sem limite rígido, só informação útil |
| `COMMANDS.md` | registro semântico: o que cada comando faz, efeito colateral, quando usar | sem limite rígido |
| `checkpoints/` | versões concluídas por `blaze-checkpoint` | backup antes de restaurar |

Modelos em `references/STATE.md`, `references/LOG.md`, `references/MAP.md`, `references/COMMANDS.md`.

## Limites

- `STATE.md` <= 60 linhas. Se estourar, o que não foi decidido some primeiro.
- `LOG.md` com rotação: ao passar de ~30KB, manter a cauda e Arquivar o resto (ex.: `LOG.1.md`).
- **Nunca** gravar segredo, token, senha, chave, `.env` ou dado pessoal. Referenciar o local, não o valor.
- Erro no mecanismo de memória nunca quebra a sessão: se algo falhar, siga working e avise em 1 linha.

## Conflito

Se a memória contradizer o código atual (estado stale), o código vence. Atualize a memória e registre a correção no `LOG.md`. Não sobrescreva decisão anterior sem avisar.

## Checklist

- [ ] `STATE.md` e `MAP.md` lidos antes de varrer o repo?
- [ ] Re-auditoria restrita ao que mudou (SHA/mtime)?
- [ ] Segredo não gravado?
- [ ] `STATE.md` atualizado no fim, com <= 60 linhas?
- [ ] `LOG.md` com a ação registrada?


