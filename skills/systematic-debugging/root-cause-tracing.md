# Root Cause Tracing

## Visão geral

Bugs frequentemente aparecem profundo na call stack (git init no diretório errado, arquivo criado no lugar errado, banco aberto com path errado). Seu instinto é corrigir onde o erro aparece, mas isso é tratar um sintoma.

**Princípio central:** Rastreie para trás pela cadeia de chamadas até achar o gatilho original, então corrija na origem.

## Quando usar

```dot
digraph when_to_use {
    "Bug appears deep in stack?" [shape=diamond];
    "Can trace backwards?" [shape=diamond];
    "Fix at symptom point" [shape=box];
    "Trace to original trigger" [shape=box];
    "BETTER: Also add defense-in-depth" [shape=box];

    "Bug appears deep in stack?" -> "Can trace backwards?" [label="yes"];
    "Can trace backwards?" -> "Trace to original trigger" [label="yes"];
    "Can trace backwards?" -> "Fix at symptom point" [label="no - dead end"];
    "Trace to original trigger" -> "BETTER: Also add defense-in-depth";
}
```

**Use quando:**
- O erro acontece profundo na execução (não no ponto de entrada)
- O stack trace mostra uma cadeia de chamadas longa
- Não está claro de onde vieram os dados inválidos
- Precisa achar qual teste/código dispara o problema

## O processo de rastreamento

### 1. Observe o sintoma
```
Error: git init failed in ~/project/packages/core
```

### 2. Encontre a causa imediata
**Que código causa isso diretamente?**
```typescript
await execFileAsync('git', ['init'], { cwd: projectDir });
```

### 3. Pergunte: O que chamou isso?
```typescript
WorktreeManager.createSessionWorktree(projectDir, sessionId)
  → called by Session.initializeWorkspace()
  → called by Session.create()
  → called by test at Project.create()
```

### 4. Continue rastreando para cima
**Que valor foi passado?**
- `projectDir = ''` (string vazia!)
- String vazia como `cwd` resolve para `process.cwd()`
- Esse é o diretório do código-fonte!

### 5. Encontre o gatilho original
**De onde veio a string vazia?**
```typescript
const context = setupCoreTest(); // Returns { tempDir: '' }
Project.create('name', context.tempDir); // Accessed before beforeEach!
```

## Adicionando stack traces

Quando não conseguir rastrear manualmente, adicione instrumentação:

```typescript
// Antes da operação problemática
async function gitInit(directory: string) {
  const stack = new Error().stack;
  console.error('DEBUG git init:', {
    directory,
    cwd: process.cwd(),
    nodeEnv: process.env.NODE_ENV,
    stack,
  });

  await execFileAsync('git', ['init'], { cwd: directory });
}
```

**Crítico:** Use `console.error()` nos testes (não logger - pode não aparecer)

**Rode e capture:**
```bash
npm test 2>&1 | grep 'DEBUG git init'
```

**Análise os stack traces:**
- Procure nomes de arquivos de teste
- Ache o número da linha que dispara a chamada
- Identifique o padrão (o mesmo teste? o mesmo parâmetro?)

## Descobrindo qual teste causa a poluição

Se algo aparece durante os testes mas você não sabe qual teste:

Use o script de bisseção `find-polluter.sh` (nesta pasta):

```bash
bash "${QODER_PLUGIN_ROOT}/skills/systematic-debugging/find-polluter.sh" '.git' 'src/**/*.test.ts'
```

Roda os testes um a um, para no primeiro polluter. Veja o script para uso.

## Exemplo real: projectDir vazio

**Sintoma:** `.git` criado em `packages/core/` (código-fonte)

**Cadeia de rastreamento:**
1. `git init` roda em `process.cwd()` ← parâmetro cwd vazio
2. WorktreeManager chamado com projectDir vazio
3. Session.create() passou string vazia
4. Teste acessou `context.tempDir` antes do beforeEach
5. setupCoreTest() retorna `{ tempDir: '' }` inicialmente

**Causa raiz:** Inicialização de variável de top-level acessando valor vazio

**Correção:** Transformou tempDir em um getter que lança erro se acessado antes do beforeEach

**Também adicionou defesa em profundidade:**
- Camada 1: Project.create() valida o diretório
- Camada 2: WorkspaceManager valida não vazio
- Camada 3: guarda NODE_ENV recusa git init fora da tmpdir
- Camada 4: logging de stack trace antes do git init

## Princípio-chave

```dot
digraph principle {
    "Found immediate cause" [shape=ellipse];
    "Can trace one level up?" [shape=diamond];
    "Trace backwards" [shape=box];
    "Is this the source?" [shape=diamond];
    "Fix at source" [shape=box];
    "Add validation at each layer" [shape=box];
    "Bug impossible" [shape=doublecircle];
    "NEVER fix just the symptom" [shape=octagon, style=filled, fillcolor=red, fontcolor=white];

    "Found immediate cause" -> "Can trace one level up?";
    "Can trace one level up?" -> "Trace backwards" [label="yes"];
    "Can trace one level up?" -> "NEVER fix just the symptom" [label="no"];
    "Trace backwards" -> "Is this the source?";
    "Is this the source?" -> "Trace backwards" [label="no - keeps going"];
    "Is this the source?" -> "Fix at source" [label="yes"];
    "Fix at source" -> "Add validation at each layer";
    "Add validation at each layer" -> "Bug impossible";
}
```

**NUNCA corrija apenas onde o erro aparece.** Rastreie para trás até achar o gatilho original.

## Dicas de stack trace

**Em testes:** Use `console.error()` e não logger - o logger pode ser suprimido
**Antes da operação:** Logue antes da operação perigosa, não depois que ela falha
**Inclua contexto:** Diretório, cwd, variáveis de ambiente, timestamps
**Capture o stack:** `new Error().stack` mostra a cadeia de chamadas completa

## Impacto no mundo real

De uma sessão de debug (2025-10-03):
- Causa raiz encontrada com rastreamento de 5 níveis
- Corrigido na origem (validação por getter)
- 4 camadas de defesa adicionadas
- 1847 testes passaram, zero poluição


