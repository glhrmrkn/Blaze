---
name: using-git-worktrees
description: Use quando for iniciar um trabalho de feature que precisa de isolamento do workspace atual, ou antes de executar um plano de implementação. Garante um workspace isolado por ferramenta nativa do harness ou, na falta dela, por fallback de git worktree, com detecção de isolamento existente, escolha de diretório (.worktrees/) e baseline de testes (worktree, isolated workspace, git worktree add, feature branch, setup, baseline testes, .worktrees).
---

# Usando git worktrees

## Visão geral

Garanta que o trabalho aconteca em um workspace isolado. Prefira as ferramentas nativas de worktree da sua plataforma. Use git worktrees manuais apenas quando não houver ferramenta nativa.

**Princípio central:** Detectar isolamento existente primeiro. Depois usar ferramentas nativas. Depois recorrer ao git. Nunca brigue com o harness.

**Anunciar no início:** "Estou usando a skill blaze:using-git-worktrees para preparar um workspace isolado."

## Step 0: Detectar isolamento existente

**Antes de criar qualquer coisa, verifique se você já está em um workspace isolado.**

```bash
GIT_DIR=$(cd "$(git rev-parse --git-dir)" 2>/dev/null && pwd -P)
GIT_COMMON=$(cd "$(git rev-parse --git-common-dir)" 2>/dev/null && pwd -P)
BRANCH=$(git branch --show-current)
START_HEAD=$(git rev-parse --verify HEAD 2>/dev/null || echo unborn)
printf 'GIT_DIR=%s\nGIT_COMMON=%s\nBRANCH=%s\nSTART_HEAD=%s\n' "$GIT_DIR" "$GIT_COMMON" "$BRANCH" "$START_HEAD"
```

Mantenha o `START_HEAD` impresso (`<START_HEAD>`) visível caso uma ferramenta nativa crie um novo worktree no Step 1a.

**Guarda de submodule:** antes de concluir "já estou em um worktree", verifique se você não está em um submodule:

```bash
# Se isto retorna um caminho, você está em um submodule, não em um worktree — trate como repo normal
git rev-parse --show-superproject-working-tree 2>/dev/null
```

**Se `GIT_DIR != GIT_COMMON` (e não e submodule):** você já está em um worktree linkado. Pule para o Step 2 (Project Setup). Não crie outro worktree.

Reporte com o estado do branch:
- Em um branch: "Já estou em um workspace isolado em `<path>` no branch `<name>`."
- Detached HEAD: "Já estou em um workspace isolado em `<path>` (detached HEAD, gerenciado externamente). Criação de branch necessária na conclusão."

**Se `GIT_DIR == GIT_COMMON` (ou está em um submodule):** você está em um checkout de repo normal.

O usuário já indicou sua preferência de worktree nas suas instruções (`AGENTS.md`)? Se não, peça consentimento antes de criar um worktree:

> "Você quer que eu prepare um worktree isolado? Ele protege o seu branch atual de mudanças."

Honre qualquer preferência declarada sem perguntar. Se o usuário recusar o consentimento, trabalhe no lugar e pule para o Step 2.

## Step 1: Criar workspace isolado

**Você tem dois mecanismos. Tente nesta ordem.**

### 1a. Ferramentas nativas de worktree (preferido)

O usuário pediu um workspace isolado (consentimento do Step 0). Você já tem algum jeito de criar um worktree? Pode ser uma ferramenta com nome como `EnterWorktree` ou `create_worktree`, um comando `/worktree`, ou uma flag `--worktree`. O Qoder Desktop não expõe ferramenta nativa de worktree por padrão — se a sua instalação ou as suas instruções declararem uma, use-a (passando `<START_HEAD>` se a ferramenta aceitar uma base ref ou revision) e depois verifique o commit base antes do Step 2.

Ferramentas nativas cuidam do posicionamento do diretório, da criação do branch e da limpeza automaticamente. Usar `git worktree add` quando você tem uma ferramenta nativa cria estado fantasma que o seu harness não consegue ver nem gerenciar.

**Trabalhe no novo worktree.** Algumas ferramentas movem a sua sessão para dentro dele (`EnterWorktree` move); outras (`create_worktree`) deixam você no checkout atual e devolvem o novo caminho. Rode a checagem de base abaixo, o Step 2, o Step 3 e todo o trabalho nesse novo caminho de worktree, não no checkout de onde você partiu.

**Verifique o commit base antes do Step 2.** Pule esta checagem se `<START_HEAD>` for `unborn`. Uma ferramenta nativa pode iniciar o novo worktree a partir da branch padrão do remote em vez de `<START_HEAD>`, deixando para trás commits locais não enviados, como um plano recem-escrito. Rode isto no novo worktree:

```bash
if [ "$(git rev-parse HEAD)" != "<START_HEAD>" ]; then
    if git merge-base --is-ancestor HEAD "<START_HEAD>"; then
        git merge --ff-only "<START_HEAD>"
    elif ! git merge-base --is-ancestor "<START_HEAD>" HEAD; then
        echo "DIVERGED: worktree=$(git rev-parse --short HEAD) start=<START_HEAD>"
    fi
fi
```

Se imprimir `DIVERGED:` (ou se o `git merge --ff-only` falhar), pare e pergunte ao seu parceiro humano em qual commit construir antes de resetar qualquer coisa. Caso contrário, continue para o Step 2.

So prossiga para o Step 1b se você não tiver ferramenta nativa de worktree disponível.

### 1b. Fallback de git worktree

**Use apenas se o Step 1a não se aplicar** — você não tem ferramenta nativa de worktree disponível. Crie um worktree manualmente usando git.

#### Seleção de diretório

Siga esta ordem de prioridade. Preferência explícita do usuário sempre vence o estado observado do filesystem.

1. **Verifique suas instruções (`AGENTS.md`) para uma preferência declarada de diretório de worktree.** Se o usuário já especificou um, use sem perguntar.

2. **Verifique se existe um diretório de worktree local do projeto:**
   ```bash
   ls -d .worktrees 2>/dev/null     # Preferido (oculto)
   ls -d worktrees 2>/dev/null      # Alternativa
   ```
   Se encontrar, use. Se ambos existirem, `.worktrees` vence.

3. **Se não houver nenhuma outra orientação disponível**, use `.worktrees/` na raiz do projeto.

#### Verificação de segurança (somente diretórios locais do projeto)

Pule esta checagem se o diretório selecionado estiver fora do repositório (por exemplo, um caminho externo declarado nas suas instruções — `git check-ignore` sai com 128 fora do repositório).

**Você DEVE verificar que um diretório local do projeto está ignorado antes de criar o worktree** (substitua pelo diretório local do projeto selecionado acima, por exemplo `.worktrees`):

```bash
git check-ignore -q "<project-local-worktree-dir>/"
```

**Se Não estiver ignorado (exit 1):** adicione ao `.gitignore`, faça commit da mudança e depois prossiga.

**Por que e crítico:** evita comitar por acidente o conteúdo do worktree no repositório.

#### Criar o worktree

```bash
# Determina o caminho com base na localização escolhida
worktree_path="$LOCATION/$BRANCH_NAME"

git worktree add "$worktree_path" -b "$BRANCH_NAME"
cd "$worktree_path"
```

Mantenha o caminho com barra `/` (o git em Windows pode devolver barra invertida): um caminho com `\` em shell precisa de escaping.

**Fallback de sandbox:** se `git worktree add` falhar com erro de permissão (negação do sandbox), diga ao usuário que o sandbox bloqueou a criação do worktree e que você está trabalhando no diretório atual. Depois rode setup e testes de baseline no lugar.

## Step 2: Project Setup

Detecte e rode automaticamente o setup adequado:

```bash
# Node.js
if [ -f package.json ]; then npm install; fi

# Rust
if [ -f Cargo.toml ]; then cargo build; fi

# Python
if [ -f requirements.txt ]; then pip install -r requirements.txt; fi
if [ -f poetry.lock ] || grep -q '\[tool\.poetry\]' pyproject.toml 2>/dev/null; then poetry install; fi

# Go
if [ -f go.mod ]; then go mod download; fi
```

## Step 3: Verificar baseline limpo

Rode os testes para garantir que o workspace começa limpo:

```bash
# Use o comando adequado ao projeto
npm test / cargo test / pytest / go test ./...
```

**Se os testes falharem:** reporte as falhas, pergunte se deve prosseguir ou investigar.

**Se os testes passarem:** reporte pronto.

### Reporte

```
Worktree pronto em <full-path>
Testes passando (<N> testes, 0 falhas)
Pronto para implementar <feature-name>
```

## Referência rápida

| Situação | Ação |
|-----------|--------|
| Já em worktree linkado | Pular criação (Step 0) |
| Em um submodule | Tratar como repo normal (guarda do Step 0) |
| Ferramenta nativa de worktree disponível | Usar (Step 1a) |
| Sem ferramenta nativa | Fallback de git worktree (Step 1b) |
| `.worktrees/` existe | Usar (verificar se está ignorado) |
| `worktrees/` existe | Usar (verificar se está ignorado) |
| Ambos existem | Usar `.worktrees/` |
| Nenhum existe | Verificar o arquivo de instruções, depois usar `.worktrees/` |
| Diretório não ignorado | Adicionar ao .gitignore + commit |
| Erro de permissão na criação | Fallback de sandbox, trabalhar no lugar |
| Testes falham no baseline | Reportar falhas + perguntar |
| Sem package.json/Cargo.toml | Pular instalação de dependências |
| Plano toca em vários repos | Criar um worktree correspondente em cada repo, com o mesmo nome de branch |

## Racionalizações comuns

| Desculpa | Realidade |
|--------|---------|
| "Obviamente não estou em um worktree — não precisa verificar" | Rode o Step 0. Isolamento criado pelo harness e submodules enganam o olhar; os comandos de detecção resolvem. |
| "`git worktree add` e mais rápido do que cacar uma ferramenta nativa" | Uma ferramenta nativa (ex.: `EnterWorktree`) e dona do posicionamento, do branching e da limpeza. Contorna-la e o erro n 1 — cria estado fantasma que o seu harness não consegue ver nem gerenciar. |
| "O diretório de worktree com certeza já está ignorado" | Rode `git check-ignore`. Um diretório de worktree não ignorado comita a árvore inteira no repo. |
| "Qualquer nome de diretório serve" | Instruções explícitas vencem um diretório local do projeto existente, que vence o default `.worktrees/`. |
| "O workspace está novo — os testes de baseline podem esperar" | Um baseline sujo torna ambígua qualquer falha posterior. Rode os testes agora; passar por cima de falhas e decisão do seu parceiro humano. |


