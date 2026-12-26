---
description: Diagnóstico do Blaze nesta sessão. Verifica se a doutrina carregou, quais skills estão disponíveis, se o hook de sessão rodou, se a memória do projeto existe e o que está inconsistente. Use para confirmar que o Blaze está ativo ou para recuperar de um estado quebrado.
---

# Blaze — diagnóstico

Execute o checklist abaixo e devolva um veredito curto: **OK**, **OK com ressalvas** ou **FALHA**, seguido das pendências (no máximo 5 linhas).

1. **Doutrina carregada?** Confirme que `blaze-core` está acessível como skill e leia o preâmbulo de `blaze-core`.
2. **Skills disponíveis.** Liste as pastas em `skills/` do plugin (ou as skills visiveis no seletor `/`). Compare com a lista esperada: `blaze-core`, `blaze-router`, `blaze-memory`, `blaze-checkpoint`, `brainstorming`, `writing-plans`, `executing-plans`, `subagent-driven-development`, `tdd`, `systematic-debugging`, `requesting-code-review`, `receiving-code-review`, `verification-before-completion`, `finishing-a-development-branch`, `using-git-worktrees`, `dispatching-parallel-agents`, `writing-skills`, `diagnosing-blaze`.
3. **Hook de sessão.** Verifique se `hooks/hooks.json` existe e registra `SessionStart`. Se o `QODER_PLUGIN_ROOT` não chegar ao script, o sintoma é: doutrina injetada mas skills não auto-acionando.
4. **Memória do projeto.** Verifique `BLAZE/STATE.md` e `BLAZE/MAP.md` no diretório de trabalho. Ausentes = memória ainda não inicializada (use `/blaze:remember init`).
5. **Módulos.** Confirme que `skills/blaze-router/references/modules/` contêm os 16 módulos: code, design, research, security, reverse, gamedev, teach, review, writing, data, meta, ops, cli, business, marketing, fallback.

Não conserte nada sem reportar. Se algo falhar, diga o que falta e o comando exato para resolver.


