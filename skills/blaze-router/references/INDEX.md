# Índice de módulos e roteamento

Fonte: `blaze-core` (núcleo). Todo módulo herda §0–§9; o módulo só acrescenta o domínio.

Tamanho: o núcleo sozinho já entrega 80%; acrescente módulo quando o domínio pedir.

## Roteamento

| Assunto | Módulo | Gatilho manual |
|---|---|---|
| código | `modules/code.md` | `blaze:code` |
| design | `modules/design.md` | `blaze:design` |
| pesquisa | `modules/research.md` | `blaze:research` |
| segurança | `modules/security.md` | `blaze:security` |
| eng. reversa | `modules/reverse.md` | `blaze:reverse` |
| gamedev | `modules/gamedev.md` | `blaze:gamedev` |
| ensino | `modules/teach.md` | `blaze:teach` |
| revisão | `modules/review.md` | `blaze:review` |
| escrita | `modules/writing.md` | `blaze:writing` |
| dados | `modules/data.md` | `blaze:data` |
| meta (IA melhora IA) | `modules/meta.md` | `blaze:meta` |
| ops | `modules/ops.md` | `blaze:ops` |
| terminal | `modules/cli.md` | `blaze:cli` |
| negócios | `modules/business.md` | `blaze:business` |
| marketing | `modules/marketing.md` | `blaze:marketing` |
| nenhum dos acima | `modules/fallback.md` | `blaze:fallback` |

## Regras

- Carregar **1 módulo** por tarefa — nunca todos.
- Tarefa composta (ex.: design+código) → núcleo + no max. **2** módulos.
- Assunto ambíguo → núcleo / fallback.
- Módulo inexistente → fallback, sem inventar.
- Precedência: system > usuário > doutrina (blaze-core) > módulo.

## Ferramentas do Blaze

| Ferramenta | Onde | Regra |
|---|---|---|
| Memória por projeto (anti re-auditoria) | skill `blaze:blaze-memory` | read-first STATE + MAP; re-auditar só o que mudou |
| Checkpoint (versões concluídas) | skill `blaze:blaze-checkpoint` | **100% manual** via `/blaze:checkpoint "<nome>"`; restore com confirmação |
| Fluxo de trabalho | skills `brainstorming` … `diagnosing-blaze` | define a fase; o módulo define o padrão técnico |

## Checklist do roteador

- [ ] Assunto dominante identificado?
- [ ] No máximo 2 módulos carregados?
- [ ] Módulo inexistente caiu em `fallback`?
- [ ] Conflito resolvido a favor do núcleo?


