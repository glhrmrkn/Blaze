---
name: blaze-router
description: Roteamento por domínio do Blaze. Use no início de qualquer tarefa para escolher o módulo técnico certo (code, design, research, security, reverse, gamedev, teach, review, writing, data, meta, ops, cli, business, marketing, fallback) e carregar apenas esse módulo, evitando carregar todos. Gatilho manual: blaze:code, blaze:security, blaze:data e demais.
---

# Blaze — roteamento por domínio

O núcleo (`blaze-core`) resolve **como** agir. O roteamento resolve **sobre o que**.

Tarefa simples: núcleo basta. Tarefa com domínio específico: núcleo + **1 módulo**.

## Regras

- Carregar **1 módulo** por tarefa. Nunca todos.
- Tarefa composta (ex.: design + código): núcleo + no máximo **2** módulos.
- Assunto ambíguo: núcleo + `fallback`.
- Módulo inexistente para o assunto: `fallback`, sem inventar módulo.
- Precedência: **system > usuário > doutrina (blaze-core) > módulo**.

Não annonce o roteamento. Carregue o módulo e siga.

## Tabela de roteamento

O índice completo, com gatilhos manuais, está em `references/INDEX.md`. Resumo:

| Assunto | Módulo | Arquivo |
|---|---|---|
| código, refatoração, debug, arquitetura | `code` | `references/modules/code.md` |
| design de interface, UX, visual | `design` | `references/modules/design.md` |
| pesquisa, busca de fonte, estado da arte | `research` | `references/modules/research.md` |
| segurança, vulnerabilidade, hardening | `security` | `references/modules/security.md` |
| engenharia reversa, análise de binário, malware | `reverse` | `references/modules/reverse.md` |
| desenvolvimento de jogo | `gamedev` | `references/modules/gamedev.md` |
| ensino, tutorial, didatica | `teach` | `references/modules/teach.md` |
| revisão de código, auditoria | `review` | `references/modules/review.md` |
| texto, redação, documento | `writing` | `references/modules/writing.md` |
| dados, pipeline, análise, métricas | `data` | `references/modules/data.md` |
| meta: fazer a IA melhorar a si mesma | `meta` | `references/modules/meta.md` |
| operação, infra, deploy, incidente | `ops` | `references/modules/ops.md` |
| terminal, shell, CLI, automação local | `cli` | `references/modules/cli.md` |
| negócios, produto, estratégia | `business` | `references/modules/business.md` |
| marketing, Growth, comunicação de lancamento | `marketing` | `references/modules/marketing.md` |
| nenhum dos acima | `fallback` | `references/modules/fallback.md` |

## Como carregar um módulo

1. Identifique o assunto dominante da tarefa.
2. Leia **apenas** o arquivo do módulo correspondente (`references/modules/<domínio>.md`).
3. Aplique: o módulo **acrescenta** regras ao núcleo; onde não houver conflito, vale o núcleo.

Módulo não substitui skill de fluxo: em trabalho de código, `code` define o padrão técnico e `tdd` / `systematic-debugging` / `requesting-code-review` definem o **processo**. Carregue os dois quando a fase do trabalho pedir.

## Combinações usuais

| Tarefa | Núcleo + módulos |
|---|---|
| "addicionar endpoint e escrever teste" | `code` + skill `blaze:tdd` |
| "investigar por que o build quebra" | `code` + skill `blaze:systematic-debugging` |
| "revisão de PR" | `review` + skill `blaze:requesting-code-review` ou `receiving-code-review` |
| "analisar este binário" | `reverse` (+ `security` se a intenção for ofensiva) |
| "montar dashboard de métricas" | `data` + `ops` |
| "instalar e configurar ferramenta no CI" | `cli` + `ops` |
| "escrever doc de arquitetura" | `writing` + `design` (no max. 2) |

## Erros de roteamento

| Erro | Correção |
|---|---|
| Carregar 3+ módulos | Reduzir a 1 (ou 2, se composto). Módulo extra só consome contexto. |
| Nenhum módulo, mas a tarefa é claramente de domínio | Aplicar `fallback` e seguir — o fallback cobre o resto. |
| Módulo carregado e o núcleo em conflito | O núcleo vence. |
| Módulo carregado "por garantia" | Não há módulos preventivos. Escolha pelo assunto. |


