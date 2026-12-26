# Escrevendo SKILL.md para descoberta

Parte da skill `blaze:writing-skills` do Blaze: o template do SKILL.md é como nomear,
descrever e dimensionar uma skill para que agents a encontrem e leiam.

## Estrutura do SKILL.md

**Frontmatter (YAML):**
- Dois campos obrigatórios: `name` e `description` (veja [agentskills.io/specification](https://agentskills.io/specification) para todos os campos suportados)
- `name`: máximo de 64 caracteres; apenas letras minúsculas, dígitos e hifens, batendo com o nome da pasta, sem hifens no início, no fim ou dobrados (sem maiúsculas, parênteses ou caracteres especiais)
- `description`: máximo de 1.024 caracteres; terceira pessoa, descreve APENAS quando usar (NÃO o que ela faz)
  - Comece com "Use quando..." para focar em condições de gatilho
  - Inclua sintomas, situações e contextos específicos
  - **NUNCA resuma o processo ou o workflow da skill** (veja "Otimização da descoberta de skills" abaixo para o porquê)
  - Mantenha abaixo de 500 caracteres se possível

```markdown
---
name: skill-name-with-hyphens
description: Use when [specific triggering conditions and symptoms]
---

# Skill Name

## Overview
What is this? Core principle in 1-2 sentences.

## When to Use
[Small inline flowchart IF decision non-obvious]

Bullet list with SYMPTOMS and use cases
When NOT to use

## Core Pattern (for techniques/patterns)
Before/after code comparison

## Quick Reference
Table or bullets for scanning common operations

## Implementation
Inline code for simple patterns
Link to file for heavy reference or reusable tools

## Common Mistakes
What goes wrong + fixes

## Real-World Impact (optional)
Concrete results
```


## Otimização da descoberta de skills (SDO)

**Crítico para a descoberta:** agents futuros precisam ENCONTRAR sua skill

### 1. Campo description rico

**Propósito:** seu agent lê a description para decidir quais skills carregar para uma dada tarefa. Faça ela responder: "Devo ler esta skill agora?"

**Formato:** comece com "Use quando..." para focar em condições de gatilho

**CRÍTICO: Description = Quando usar, NÃO o que a skill faz**

A description deve descrever APENAS condições de gatilho. NÃO resuma o processo ou o workflow da skill na description.

**Por que isso importa:** os testes revelaram que quando uma description resume o workflow da skill, o agent pode seguir a description em vez de ler o conteúdo completo da skill. Uma description dizendo "code review entre tarefas" fez um agent fazer UM review, mesmo quando o flowchart da skill mostrava claramente DOIS reviews (conformidade com a spec e depois qualidade do código).

Quando a description foi mudada para apenas "Use when executing implementation plans with independent tasks" (sem resumo de workflow), o agent leu corretamente o flowchart e seguiu o processo de review em dois estágios.

**A armadilha:** descriptions que resumem o workflow criam um atalho que os agents vão pegar. O corpo da skill vira documentação que os agents pulam.

```yaml
# RUIM: resume o workflow - os agents podem seguir isso em vez de ler a skill
description: Use when executing plans - dispatches subagent per task with code review between tasks

# RUIM: detalhe de processo demais
description: Use for TDD - write test first, watch it fail, write minimal code, refactor

# BOM: só condições de gatilho, sem resumo de workflow
description: Use when executing implementation plans with independent tasks in the current session

# BOM: apenas condições de gatilho
description: Use when implementing any feature or bugfix, before writing implementation code
```

**Conteúdo:**
- Use gatilhos, sintomas e situações concretas que sinalizem que esta skill se aplica
- Descreva o *problema* (condições de corrida, comportamento inconsistente), não *sintomas específicos de linguagem* (setTimeout, sleep)
- Mantenha os gatilhos agnósticos à tecnologia, a não ser que a skill em si seja específica de uma tecnologia
- Se a skill é específica de uma tecnologia, deixe isso explícito no gatilho
- Escreva na terceira pessoa (é injetado no system prompt)
- **NUNCA resuma o processo ou o workflow da skill**

```yaml
# RUIM: abstrato demais, vago, não diz quando usar
description: For async testing

# RUIM: primeira pessoa
description: I can help you with async tests when they're flaky

# RUIM: menciona tecnologia mas a skill não é específica dela
description: Use when tests use setTimeout/sleep and are flaky

# BOM: começa com "Use when", descreve o problema, sem workflow
description: Use when tests have race conditions, timing dependencies, or pass/fail inconsistently

# BOM: skill específica de tecnologia com gatilho explícito
description: Use when using React Router and handling authentication redirects
```

### 2. Cobertura de palavras-chave

Use palavras que um agent buscaria:
- Mensagens de erro: "Hook timed out", "ENOTEMPTY", "race condition"
- Sintomas: "flaky", "hanging", "zombie", "pollution"
- Sinônimos: "timeout/hang/freeze", "cleanup/teardown/afterEach"
- Ferramentas: comandos reais, nomes de biblioteca, tipos de arquivo

### 3. Naming descritivo

**Use voz ativa, começando pelo verbo:**
- **Bom**: `creating-skills` e não `skill-creation`
- **Bom**: `condition-based-waiting` e não `async-test-helpers`

### 4. Eficiência de tokens (crítico)

**Problema:** skills injetadas no início da sessão são carregadas em toda conversa, e todo token de um `SKILL.md` sob demanda disputa espaço com o histórico da conversa depois de carregado. Após uma compaction, o Qoder Desktop reanexa cada skill invocada cortada em 20.000 caracteres; o que passar do corte sai do contexto, a não ser que o agent releia o arquivo.

**Limites de tamanho:**
- **Skills de toda sessão / bootstrap:** mire em `<500 words` (`wc -w path/to/skill/SKILL.md`) — elas entram em toda conversa, então cada linha paga em toda sessão.
- **Arquivos `SKILL.md` sob demanda:** mantenha abaixo de 20.000 bytes (`wc -c path/to/skill/SKILL.md`). No repositório do plugin Blaze, `tests/skill-size/test-skill-size.sh` impõe esse teto para cada skill.
- Mova material de referência pesado ou workflows condicionais para `references/`, para que o agent os leia direto do disco apenas no passo que precisa.
- Escreva apenas o que o agent não saberia nem faria sem ser instruído.

**Técnicas:**

**Mova detalhes para o help da ferramenta:**
```bash
# RUIM: documenta todas as flags no SKILL.md
search-conversations supports --text, --both, --after DATE, --before DATE, --limit N

# BOM: referência --help
search-conversations supports multiple modes and filters. Run --help for details.
```

**Use referências cruzadas:**
```markdown
# RUIM: repete detalhes de workflow
When searching, dispatch subagent with template...
[20 lines of repeated instructions]

# BOM: referência outra skill
Always use subagents (50-100x context savings). REQUIRED: Use [other-skill-name] for workflow.
```

**Comprime exemplos:**
```markdown
# RUIM: exemplo verboso (42 palavras)
seu parceiro humano: "Como lidamos com erros de autenticação no React Router antes?"
Você: Vou buscar conversas passadas por padrões de autenticação do React Router.
[Dispatch subagent with search query: "React Router authentication error handling 401"]

# BOM: exemplo mínimo (20 palavras)
Parceiro: "Como lidamos com erros de auth no React Router?"
Você: Buscando...
[Dispatch subagent → synthesis]
```

**Elimine redundância:**
- Não repita o que está em skills referenciadas
- Não explique o que é óbvio a partir do comando
- Não inclua vários exemplos do mesmo padrão

**Verificação:**
```bash
# Skills de toda sessão / bootstrap: mire em <500 palavras
wc -w path/to/bootstrap-skill/SKILL.md

# Todo SKILL.md deve ficar abaixo de 20.000 bytes
wc -c path/to/skill/SKILL.md

# Quando estiver trabalhando dentro do checkout do repositório do plugin:
bash tests/skill-size/test-skill-size.sh
```

**Nomeie pelo que você FAZ ou pelo insight central:**
- **Bom**: `condition-based-waiting` > `async-test-helpers`
- **Bom**: `using-skills` e não `skill-usage`
- **Bom**: `flatten-with-flags` > `data-structure-refactoring`
- **Bom**: `root-cause-tracing` > `debugging-techniques`

**Gerúndios (-ing) funcionam bem para processos:**
- `creating-skills`, `testing-skills`, `debugging-with-logs`
- Ativos, descrevem a ação que você está tomando

### 5. Referência cruzada a outras skills

**Ao escrever documentação que referência outras skills:**

Use apenas o nome da skill, com marcadores explícitos de requisito:
- **Bom**: `**SUB-SKILL OBRIGATÓRIA:** Use a skill \`tdd\``
- **Bom**: `**FUNDO OBRIGATÓRIO:** Você DEVE entender a skill \`systematic-debugging\``
- **Ruim**: `See skills/testing/test-driven-development` (não deixa claro se é obrigatório)
- **Ruim**: `@skills/testing/test-driven-development/SKILL.md` (força o carregamento e queima contexto)

**Por que não usar links com @:** a sintaxe `@` força o carregamento imediato dos arquivos, consumindo 200k+ de contexto antes de você precisar deles.


