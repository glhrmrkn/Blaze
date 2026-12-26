---
name: dispatching-parallel-agents
description: Use quando houver 2 ou mais tarefas independentes, sem estado compartilhado nem dependências sequenciais, que podem ser executadas em paralelo. Cada tarefa vira um subagent com contexto isolado, prompt focado e saída esperada, seguido de review e integração das mudanças (parallel agents, subagent, agent tool, tasks in parallel, concurrency, isolated context, dispatch).
---

# Despachando agents em paralelo

## Visão geral

Você delega tarefas a agents especializados com contexto isolado. Construindo com precisão as instruções e o contexto deles, você garante que permanecam focados e tenham sucesso na tarefa. Eles nunca devem herdar o contexto ou o histórico da sua sessão — você constrói exatamente o que precisam. Isso também preserva o seu próprio contexto para o trabalho de coordenação.

Quando você tem múltiplas falhas sem relação (arquivos de teste diferentes, subsistemas diferentes, bugs diferentes), investigar isso de forma sequencial desperdiça tempo. Cada investigação e independente e pode acontecer em paralelo.

**Princípio central:** despache um agent por domínio de problema independente. Deixe-os trabalhar concorrentemente.

## Quando usar

```dot
digraph when_to_use {
    "Múltiplas falhas?" [shape=diamond];
    "São independentes?" [shape=diamond];
    "Um agent investiga tudo" [shape=box];
    "Um agent por domínio de problema" [shape=box];
    "Podem trabalhar em paralelo?" [shape=diamond];
    "Agents sequenciais" [shape=box];
    "Despacho paralelo" [shape=box];

    "Múltiplas falhas?" -> "São independentes?" [label="sim"];
    "São independentes?" -> "Um agent investiga tudo" [label="não - relacionadas"];
    "São independentes?" -> "Podem trabalhar em paralelo?" [label="sim"];
    "Podem trabalhar em paralelo?" -> "Despacho paralelo" [label="sim"];
    "Podem trabalhar em paralelo?" -> "Agents sequenciais" [label="não - estado compartilhado"];
}
```

**Use quando:**
- 3+ arquivos de teste falhando com causas raiz diferentes
- Vários subsistemas quebrados de forma independente
- Cada problema pode ser entendido sem contexto dos outros
- Nenhum estado compartilhado entre as investigações

**Não use quando:**
- As falhas são relacionadas (consertar uma pode consertar as outras)
- Precisa entender o estado completo do sistema
- Os agents interfeririam uns nos outros

## O padrão

### 1. Identificar domínios independentes

Agrupe as falhas pelo que está quebrado:
- Testes do Arquivo A: fluxo de aprovação de tool
- Testes do Arquivo B: comportamento de conclusão em lote
- Testes do Arquivo C: funcionalidade de abort

Cada domínio e independente — consertar aprovação de tool não afeta os testes de abort.

### 2. Criar tarefas focadas de agent

Cada agent recebe:
- **Escopo específico:** um arquivo de teste ou subsistema
- **Meta clara:** fazer estes testes passarem
- **Restrições:** não mudar outro código
- **Saída esperada:** resumo do que encontrou e corrigiu

### 3. Despachar em paralelo

Emita os três despachos de subagent na mesma resposta — eles rodam em paralelo. No Qoder Desktop, use a ferramenta `Agent`, que aceita `description`, `prompt` e `subagent_type`; cada subagent roda em sessão própria, sem herdar o contexto da sua:

```text
Agent (general-purpose): "Corrigir as falhas de agent-tool-abort.test.ts"
Agent (general-purpose): "Corrigir as falhas de batch-completion-behavior.test.ts"
Agent (general-purpose): "Corrigir as falhas de tool-approval-race-conditions.test.ts"
# Os três rodam concorrentemente.
```

Múltiplas chamadas de dispatch em uma resposta = execução paralela. Uma por resposta = sequencial.

### 4. Revisar e integrar

Quando os agents voltarem:
- Leia cada resumo
- Verifique se as correções não conflitam
- Rode a suíte de testes completa
- Integre todas as mudanças

## Estrutura do prompt do agent

Bons prompts de agent são:
1. **Focados** — um domínio de problema claro
2. **Autossuficientes** — todo o contexto necessário para entender o problema
3. **Específicos sobre a saída** — o que o agent deve devolver?

```markdown
Corrigir os 3 testes que falham em src/agents/agent-tool-abort.test.ts:

1. "should abort tool with partial output capture" - espera 'interrupted at' na mensagem
2. "should handle mixed completed and aborted tools" - fast tool aborted em vez de completed
3. "should properly track pendingToolCount" - espera 3 resultados mas recebe 0

Estes são problemas de timing/race condition. Sua tarefa:

1. Ler o arquivo de teste e entender o que cada teste verifica
2. Identificar a causa raiz - problema de timing ou bug real?
3. Corrigir com:
   - Substituir timeouts arbitrários por espera baseada em evento
   - Corrigir bugs na implementação de abort, se encontrar
   - Ajustar as expectativas do teste se o comportamento testado mudou

Não apenas aumente os timeouts - encontre o problema real.

Retorne: resumo do que encontrou e do que corrigiu.
```

## Erros comuns

**Ruim — amplo demais:** "Consertar todos os testes" — o agent se perde
**Bom — específico:** "Consertar agent-tool-abort.teste.ts" — escopo focado

**Ruim — sem contexto:** "Consertar o race condition" — o agent não sabe onde
**Bom — com contexto:** cole as mensagens de erro e os nomes dos testes

**Ruim — sem restrições:** o agent pode refatorar tudo
**Bom — com restrições:** "Não mude o código de produção" ou "Conserte apenas os testes"

**Ruim — saída vaga:** "Consertar" — você não sabe o que mudou
**Bom — saída específica:** "Retorne o resumo da causa raiz e das mudanças"

## Quando Não usar

**Falhas relacionadas:** consertar uma pode consertar as outras — investigue junto primeiro
**Precisa de contexto completo:** entender exige ver o sistema inteiro
**Debug exploratório:** você ainda não sabe o que está quebrado
**Estado compartilhado:** os agents interfeririam (editando os mesmos arquivos, usando os mesmos recursos)

## Exemplo real de uma sessão

**Cenário:** 6 falhas de teste em 3 arquivos depois de um refactor grande

**Falhas:**
- agent-tool-abort.teste.ts: 3 falhas (problemas de timing)
- batch-completion-behavior.teste.ts: 2 falhas (tools não executando)
- tool-approval-race-conditions.teste.ts: 1 falha (execution count = 0)

**Decisão:** domínios independentes — lógica de abort separada de conclusão em lote separada de race conditions

**Despacho:**
```
Agent 1 → Corrigir agent-tool-abort.test.ts
Agent 2 → Corrigir batch-completion-behavior.test.ts
Agent 3 → Corrigir tool-approval-race-conditions.test.ts
```

**Resultados:**
- Agent 1: substituiu timeouts por espera baseada em evento
- Agent 2: corrigiu bug na estrutura de eventos (threadId no lugar errado)
- Agent 3: adicionou espera pela execução assincrona da tool completar

**Integração:** todas as correções independentes, sem conflitos, suíte completa verde

## Verificação

Depois que os agents voltarem:
1. **Revise cada resumo** — entenda o que mudou
2. **Verifique conflitos** — os agents editaram o mesmo código?
3. **Rode a suíte completa** — verifique se todas as correções funcionam juntas
4. **Spot check** — agents podem cometer erros sistematicos


