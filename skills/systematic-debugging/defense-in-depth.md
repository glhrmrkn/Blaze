# Defense-in-Depth Validation

## Visão geral

Quando você corrige um bug causado por dados inválidos, adicionar validação em um único lugar parece suficiente. Mas essa única checagem pode ser contornada por caminhos de código diferentes, por refatoração ou por mocks.

**Princípio central:** Valide em TODA camada por onde os dados passam. Torne o bug estruturalmente impossível.

## Por que múltiplas camadas

Validação única: "Corrigimos o bug"
Múltiplas camadas: "Tornamos o bug impossível"

Camadas diferentes pegam casos diferentes:
- A validação de entrada pega a maioria dos bugs
- A lógica de negócio pega os casos de borda
- As guardas de ambiente evitam perigos específicos de contexto
- O logging de debug ajuda quando as outras camadas falham

## As Quatro Camadas

### Camada 1: Validação no ponto de entrada
**Propósito:** Rejeitar entrada obviamente inválida na fronteira da API

```typescript
function createProject(name: string, workingDirectory: string) {
  if (!workingDirectory || workingDirectory.trim() === '') {
    throw new Error('workingDirectory cannot be empty');
  }
  if (!existsSync(workingDirectory)) {
    throw new Error(`workingDirectory does not exist: ${workingDirectory}`);
  }
  if (!statSync(workingDirectory).isDirectory()) {
    throw new Error(`workingDirectory is not a directory: ${workingDirectory}`);
  }
  // ... prosseguir
}
```

### Camada 2: Validação na lógica de negócio
**Propósito:** Garantir que os dados façam sentido para esta operação

```typescript
function initializeWorkspace(projectDir: string, sessionId: string) {
  if (!projectDir) {
    throw new Error('projectDir required for workspace initialization');
  }
  // ... prosseguir
}
```

### Camada 3: Guardas de ambiente
**Propósito:** Prevenir operações perigosas em contextos específicos

```typescript
import { tmpdir } from 'node:os';
import { resolve, normalize, sep } from 'node:path';

async function gitInit(directory: string) {
  // Em testes, recusa git init fora de diretórios temporários
  if (process.env.NODE_ENV === 'test') {
    const normalized = normalize(resolve(directory));
    const tmpDir = normalize(resolve(tmpdir()));
    const prefix = tmpDir.endsWith(sep) ? tmpDir : tmpDir + sep;

    if (normalized !== tmpDir && !normalized.startsWith(prefix)) {
      throw new Error(
        `Refusing git init outside temp dir during tests: ${directory}`
      );
    }
  }
  // ... prosseguir
}
```

### Camada 4: Instrumentação de debug
**Propósito:** Capturar contexto para a forense

```typescript
async function gitInit(directory: string) {
  const stack = new Error().stack;
  logger.debug('About to git init', {
    directory,
    cwd: process.cwd(),
    stack,
  });
  // ... prosseguir
}
```

## Aplicando o padrão

Quando você achar um bug:

1. **Rastreie o fluxo de dados** - De onde vem o valor ruim? Onde é usado?
2. **Mapeie todos os checkpoints** - Liste todo ponto por onde os dados passam
3. **Adicione validação em cada camada** - Entrada, negócio, ambiente, debug
4. **Teste cada camada** - Tente contornar a camada 1, verifique se a camada 2 pega

## Exemplo de uma sessão

Bug: `projectDir` vazio causou `git init` no código-fonte

**Fluxo de dados:**
1. Setup do teste → string vazia
2. `Project.create(name, '')`
3. `WorkspaceManager.createWorkspace('')`
4. `git init` roda em `process.cwd()`

**Quatro camadas adicionadas:**
- Camada 1: `Project.create()` valida não vazio/existente/gravável
- Camada 2: `WorkspaceManager` valida projectDir não vazio
- Camada 3: `WorktreeManager` recusa git init fora da tmpdir em testes
- Camada 4: logging de stack trace antes do git init

**Resultado:** Todos os 1847 testes passaram, bug impossível de reproduzir

## Insight-chave

Todas as quatro camadas foram necessárias. Durante os testes, cada camada pegou bugs que as outras deixaram passar:
- Caminhos de código diferentes contornaram a validação de entrada
- Mocks contornaram as checagens de lógica de negócio
- Casos de borda em plataformas diferentes precisaram das guardas de ambiente
- O logging de debug identificou uso estrutural incorreto

**Não pare em um único ponto de validação.** Adicione checagens em todas as camadas.


