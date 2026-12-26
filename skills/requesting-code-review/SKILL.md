---
name: requesting-code-review
description: Use quando concluir uma tarefa, implementar uma feature grande ou antes de um merge, para despachar um subagente reviewer e pegar os problemas antes que eles se propaguem (code review, request code review, reviewer subagent, git diff review, review before merge).
---

# Solicitando code review

Despache um subagente reviewer de código para pegar os problemas antes que eles se propaguem. O reviewer recebe um contexto precisamente construído para avaliação — nunca o histórico da sua sessão.

**Princípio central:** Review cedo, review sempre.

## Quando solicitar review

**Obrigatório:**
- Depois de concluir uma feature grande
- Antes do merge para main

**Opcional, mas valioso:**
- Quando estiver travado (perspectiva nova)
- Antes de um refactor (checagem de baseline)
- Depois de corrigir um bug complexo

**Executando um plano?** `subagent-driven-development` faz review de cada tarefa com seu próprio task reviewer, e tanto ele quanto `executing-plans` terminam com um review do branch inteiro usando [code-reviewer.md](code-reviewer.md). Siga os passos de review deles; não acrescente um review seu depois de cada tarefa.

## Como solicitar

**1. Obtenha os SHAs do git:**
```bash
BASE_SHA=$(git rev-parse HEAD~1)  # ou: git merge-base origin/main HEAD
HEAD_SHA=$(git rev-parse HEAD)
```

**2. Despache o subagente reviewer de código:**

Despache um subagente `general-purpose` com a ferramenta `Agent` do Qoder (o subagente roda em sessão própria), preenchendo o template em [code-reviewer.md](code-reviewer.md)

**Placeholders:**
- `[DESCRIPTION]` - Resumo breve do que você construiu
- `[PLAN_OR_REQUIREMENTS]` - O que aquilo deveria fazer
- `[BASE_SHA]` - Commit inicial
- `[HEAD_SHA]` - Commit final

**3. Aja sobre o feedback:**
- Corrija issues Critical imediatamente
- Corrija issues Important antes de prosseguir
- Anote issues Minor para depois
- Discuta se o reviewer estiver errado (com raciocínio)

## Rationalizations comuns

| Excusa | Realidade |
|--------|---------|
| "Vou só revisar o diff eu mesmo em vez de despachar um reviewer" | Você é o coordenador — revisar o diff inline queima a janela de contexto de que você precisa para continuar conduzindo o trabalho. Despache um subagente reviewer: o diff e a avaliação vivem no contexto dele, e só os achados voltam para você. |
| "O reviewer precisa de todo o histórico da minha sessão para entender a mudança" | Passe um contexto precisamente construído, nunca o histórico da sua sessão. Isso mantém o reviewer no produto de trabalho, não no seu processo de pensamento. |

## Red flags

**Nunca:**
- Pule o review porque "é simples"
- Ignore issues Critical
- Prosiga com issues Important não corrigidas
- Discuta com feedback técnico válido

**Se o reviewer estiver errado:**
- Discuta com raciocínio técnico
- Mostre código/testes que provam que funciona
- Peça esclarecimento

Veja o template em: [code-reviewer.md](code-reviewer.md)


