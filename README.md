# Blaze

Framework de trabalho agentic para **Qoder Desktop**. Reune duas camadas:

- **Fluxo** — metodologia de desenvolvimento de ponta a ponta (brainstorm, plano, execução, TDD, revisão, worktree, agentes paralelos), no espírito do `obra/superpowers`.
- **Doutrina** — como pensar, comunicar e parar; roteamento por domínio; memória persistente por projeto, no espírito do `SmartifyX`.

Tudo em **português (BR)**, com termos técnicos em inglês (TDD, worktree, commit, diff, hook, skill, subagent).

## Instalação

**Qoder Desktop**

1. `Extensions -> Plugins -> Add Plugins -> Import plugin`.
2. Selecione o arquivo `blaze-<versão>.zip` (gerado por `scripts/package-plugin.mjs`).
3. Confirme. As skills passam a aparecer no seletor `/` do campo de tarefa.

**Qoder CLI**

```bash
qoder plugins install /caminho/para/blaze
```

**Como drop-in (sem plugin)**: copie `skills/*` para `~/.qoder/skills/` e `commands/*.md` para `~/.qoder/commands/`. Perde-se o hook de sessão e o prefixo `/blaze:`.

## Como usar

- **Automático**: a skill `blaze:blaze-core` e o `blaze-router` entram por descrição; o fluxo (`tdd`, `systematic-debugging`, `requesting-code-review`...) é acionado conforme a fase do trabalho.
- **Manual**: digite `/` e escolha a skill, ou use os comandos `/blaze:...`.

| Comando | Função |
|---|---|
| `/blaze:check` | diagnóstico do Blaze na sessão |
| `/blaze:remember` | memória do projeto (`init`, registro, leitura de estado) |
| `/blaze:checkpoint` | cria versão concluída (manual) |
| `/blaze:checkpoints` | lista as versões salvas |
| `/blaze:restore` | restaura um checkpoint (com confirmação e backup) |
| `/blaze:review` | revisão de código com veredito real |
| `/blaze:plan` | plano de implementação executável |
| `/blaze:módulos` | módulos de domínio e quando usar cada um |

## Skills

| Skill | Quando entra |
|---|---|
| `blaze-core` | doutrina, precedência, sinais de alarme — sempre |
| `blaze-router` | escolhe o módulo de domínio (1 por tarefa, no máx. 2) |
| `blaze-memory` | estado do projeto: `BLAZE/STATE.md`, `LOG.md`, `MAP.md`, `COMMANDS.md` |
| `blaze-checkpoint` | versão concluída, 100% manual |
| `brainstorming` | antes de qualquer implementação não trivial |
| `writing-plans` | plano executável com critério de aceite |
| `executing-plans` | executar o plano em lotes (batches) com checkpoint |
| `subagent-driven-development` | implementação por subagentes, task por task |
| `tdd` | ciclo red / green / refactor, teste antes do código |
| `systematic-debugging` | bug reproduzido: hipótese, evidência, causa raiz |
| `requesting-code-review` | pedir review com contexto e escopo |
| `receiving-code-review` | aplicar review sem reescrever o patch |
| `verification-before-completion` | prova antes de dizer "pronto" |
| `finishing-a-development-branch` | merge, PR ou descarte do branch |
| `using-git-worktrees` | worktree isolado para trabalho paralelo |
| `dispatching-parallel-agents` | 2+ subagentes independentes em paralelo |
| `writing-skills` | autorar e testar skills novas |
| `diagnosing-blaze` | auditar sessões: custo, re-auditoria, retrabalho |

## Módulos de domínio

Roteados pelo `blaze-router` a partir de `skills/blaze-router/references/modules/`:

`code` · `design` · `research` · `security` · `reverse` · `gamedev` · `teach` · `review` · `writing` · `data` · `meta` · `ops` · `cli` · `business` · `marketing` · `fallback`

Cada módulo herda `blaze-core` §0–§9 e acrescenta apenas o que é do domínio.

## Memória por projeto

O Blaze grava estado em `<projeto>/BLAZE/`:

| Arquivo | Papel | Limite |
|---|---|---|
| `STATE.md` | decisões e motivo, estado atual, armadilhas, próximos passos | 60 linhas |
| `LOG.md` | append-only, uma linha por ação | rotação ~30KB |
| `MAP.md` | semântica: convenções, comandos, fingerprints | — |
| `COMMANDS.md` | o que cada comando faz e quando usar | — |
| `checkpoints/` | versões concluídas | — |

Regra: ler antes de re-auditar, gravar no fim da tarefa, nunca gravar segredo.

## Hook de sessão

`hooks/hooks.json` registra `SessionStart`: o script `hooks/session-start.mjs` injeta o bloco da doutrina (regra, constituição, prioridade, sinais de alarme) e o `BLAZE/STATE.md` do projeto, se existir.

Requisitos: `node` no `PATH`. Se faltar, o hook falha silenciosamente (a sessão não quebra) e o bootstrap passa a depender do auto-trigger por descrição. Para desligar, remova o arquivo `hooks/hooks.json` do pacote ou desative o plugin.

O script é best-effort por design: nunca interrompe a sessão, nunca escreve fora do projeto.

## Desenvolvimento

```bash
node scripts/validate-plugin.mjs     # layout, frontmatter, higiene, referências
node scripts/package-plugin.mjs      # gera dist/blaze-<versão>.zip
node scripts/fix-accents.mjs <arquivos...>  # normaliza acentuação PT-BR
```

O validador falha (exit 1) com frontmatter inválido, skill sem `SKILL.md`, módulo ou script referenciado inexistente, JSON quebrado e caminho absoluto no pacote.

## Limites conhecidos

- O hook depende de `node` no `PATH`; sem ele, não há injeção de contexto no início da sessão.
- `graphify` (busca estrutural em grafo) não faz parte do Blaze: use `Grep`/`Glob`/subagente.
- Memória e escrita em arquivo — não substitui contexto do modelo nem indexação do Qoder.
- Checkpoint é manual por decisão: versão sem commit automático, sem hook que grave snapshot sozinho.


