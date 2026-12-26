---
description: Lista os módulos de domínio do Blaze com o assunto que cada um cobre e quando usa-lo. Use para escolher o módulo técnico certo antes de começar uma tarefa.
---

# Blaze — módulos de domínio

Mostre a tabela de roteamento (uma linha por módulo) e o gatilho manual de cada um:

| Assunto | Módulo | Gatilho |
|---|---|---|
| código, refatoração, debug, arquitetura | code | `blaze:code` |
| design de interface, UX, visual | design | `blaze:design` |
| pesquisa, fonte, estado da arte | research | `blaze:research` |
| segurança, vulnerabilidade, hardening | security | `blaze:security` |
| engenharia reversa, binário, malware | reverse | `blaze:reverse` |
| desenvolvimento de jogo | gamedev | `blaze:gamedev` |
| ensino, tutorial, didatica | teach | `blaze:teach` |
| revisão de código, auditoria | review | `blaze:review` |
| texto, redação, documento | writing | `blaze:writing` |
| dados, pipeline, métricas | data | `blaze:data` |
| meta: a IA melhorando a si mesma | meta | `blaze:meta` |
| operação, infra, deploy, incidente | ops | `blaze:ops` |
| terminal, shell, CLI, automação local | cli | `blaze:cli` |
| negócios, produto, estratégia | business | `blaze:business` |
| marketing, lancamento | marketing | `blaze:marketing` |
| nenhum dos acima | fallback | `blaze:fallback` |

Regras: 1 módulo por tarefa, no máximo 2 se a tarefa for composta. O módulo acrescenta o núcleo (`blaze-core`); nunca o substitui.

Se o usuário já indicó o que quer, carregue o módulo correspondente em `skills/blaze-router/references/modules/` e siga.


