---
name: finishing-a-development-branch
description: Use quando a implementação estiver concluída, todos os testes passarem e for preciso decidir como integrar o trabalho: merge local no branch base, push e criação de PR, ou manter o branch como está. Cobre a verificação da suíte de testes, a detecção de worktree, o menu de opções, a execução da escolha e a limpeza do workspace sem apagar arquivos nunca commitados (merge, pull request, PR, worktree, cleanup, branch, testes, discard).
---

# Finalizando um branch de desenvolvimento

## Visão geral

**Princípio central:** Verificar testes → Detectar ambiente → Apresentar opções → Executar escolha → Limpar.

**Anunciar no início:** "Estou usando a skill blaze:finishing-a-development-branch para concluir este trabalho."

## Arquivos nunca commitados não são seus para apagar

Um arquivo em um worktree que nunca foi commitado (tudo que `git status --porcelain` lista) não existe em lugar nenhum: nem em nenhum branch, nem no histórico do git, nem e recuperável. Não o apague por conta própria, por qualquer via: sem `rm`, sem `git clean`, sem `git stash`, sem `git checkout`/`git restore`, sem `git worktree remove --force`. "Limpar", "remover o worktree" e "deletar o branch" não cobrem esses arquivos. Somente a resposta do seu parceiro humano sobre esses arquivos específicos cobre.

Se você perguntar e não receber resposta (a pergunta foi pulada, a sessão é não-interativa, ou ele não responde), a resposta é **guardar os arquivos**: deixe os arquivos e o worktree no lugar, termine o resto do trabalho e encerre seu turno com a lista de arquivos e a pergunta.

## Step 1: Verificar testes

Rode a suíte de testes completa do projeto (`npm test` / `cargo test` / `pytest` / `go test ./...`).

**Se os testes falharem**, reporte as falhas e pare — o menu vem depois de uma suíte verde:

```
Testes falhando (<N> falhas). Precisa corrigir antes de concluir:

[Mostrar falhas]
```

**Se os testes passarem:** continue para o Step 2.

## Step 2: Detectar ambiente

```bash
GIT_DIR=$(cd "$(git rev-parse --git-dir)" 2>/dev/null && pwd -P)
GIT_COMMON=$(cd "$(git rev-parse --git-common-dir)" 2>/dev/null && pwd -P)
# Capture agora, ainda dentro do workspace — o Step 5 muda de diretório
# antes da limpeza (Step 6) precisa deste valor
WORKTREE_PATH=$(git rev-parse --show-toplevel)
```

No Windows, `git rev-parse --show-toplevel` devolve o caminho com barra
invertida. Normalize para `/` antes de usar o valor em comandos, para evitar
escaping de shell:

```bash
# Normaliza o caminho do worktree para barra '/'
WORKTREE_PATH=$(git rev-parse --show-toplevel | tr '\\' '/')
```

Se `GIT_DIR != GIT_COMMON`, liste os arquivos que existem apenas neste worktree:

```bash
git status --porcelain -uall
```

Se imprimir algo, o worktree não pode ser limpo até o seu parceiro humano decidir o que acontece com esses arquivos (ver Step 6). Testes e a integração escolhida ainda podem seguir.

Os próprios plan workspaces e as sessões de brainstorm persistidas do Blaze se ignoram, então `git status` os omite e o `git worktree remove` do Step 6 os apaga sem recusar. Do topo do worktree, verifique se sobraram diretórios ali também:

```bash
find .blaze/sdd .blaze/brainstorm -mindepth 1 -maxdepth 1 -type d 2>/dev/null || true
```

Cada diretório impresso (um plan workspace inacabado ou irmão, ou uma sessão de brainstorm persistida com `--project-dir`) conta junto com a listagem do `git status` acima e trava a limpeza até o seu parceiro humano decidir (ver Step 6).

Isso determina qual menu mostrar e como a limpeza funciona:

| Estado | Menu | Limpeza |
|-------|------|---------|
| `GIT_DIR == GIT_COMMON` (repo normal) | 3 opções padrão | Não há worktree para limpar |
| `GIT_DIR != GIT_COMMON`, branch nomeado | 3 opções padrão | Por proveniência (ver Step 6) |
| `GIT_DIR != GIT_COMMON`, detached HEAD | 2 opções reduzidas (sem merge) | Gerenciado externamente — deixar no lugar |

## Step 3: Determinar o branch base

O branch base e aquilo de onde este trabalho bifurcou — normalmente nomeado no
plano, na conversa ou no upstream do branch. Se ele ainda não for conhecido,
pergunte: "Este branch foi dividido a partir de <sua melhor estimativa> — está
correto?" Confirme antes do merge: fazer merge no base errado e caro de desfazer.

## Step 4: Apresentar opções

**Repo normal e worktree com branch nomeado — apresente exatamente estas 3 opções:**

```
Implementação concluída. O que você quer fazer?

1. Fazer merge de volta para <base-branch> localmente
2. Push e criar um Pull Request
3. Manter o branch como está (eu resolvo depois)

Qual opção?
```

**Detached HEAD — apresente exatamente estas 2 opções:**

```
Implementação concluída. Você está em um detached HEAD (workspace gerenciado externamente).

1. Push como novo branch e criar um Pull Request
2. Manter como está (eu resolvo depois)

Qual opção?
```

Apresente o menu exatamente como escrito — conciso, com todas as opções vindo
da lista acima. Descartar o trabalho acontece apenas em resposta ao seu
parceiro humano pedir explicitamente (ver "Se o seu parceiro humano pedir para
descartar o trabalho" abaixo). Espere a resposta dele; a decisão de integração
e dele.

## Step 5: Executar escolha

### Opção 1: Merge local

```bash
# Obtem a raiz do repo principal para segurança do CWD
MAIN_ROOT=$(git -C "$(git rev-parse --git-common-dir)/.." rev-parse --show-toplevel)
cd "$MAIN_ROOT"

# Merge primeiro — verifica o sucesso antes de remover qualquer coisa
git checkout <base-branch>
git pull
git merge <feature-branch>

# Verifica os testes no resultado do merge
<test command>
```

Se os testes falharem no resultado do merge: pare, deixe o worktree e o branch no
lugar e investigue — nada foi enviado para o remote, então o merge e local e
recuperável.

Com o resultado do merge verde: limpe o worktree (Step 6), depois delete o
branch:

```bash
git branch -d <feature-branch>
```

### Opção 2: Push e criação do PR

```bash
git push -u origin <feature-branch>
# A partir de um detached HEAD, nomeie o novo branch no remote:
# git push origin HEAD:refs/heads/<new-branch>
```

Depois crie o pull/merge request contra <base-branch> com as ferramentas da
forge — a CLI dela, se houver uma, ou a URL de criação que a maioria das forges
imprime quando você faz push — seguindo o template de PR e as convenções do
repo, se existirem, e reporte a URL ao seu parceiro humano.

Se a mensagem final de um executor de plano listou pendências adiadas ou
achados deixados em espera, copie essas linhas para a descrição do PR em
"Deferred items": e ali que o seu parceiro humano revisa, e aquilo sobrevive a
sessão.

Mantenha o worktree — o seu parceiro humano itera no feedback do PR ali.

### Opção 3: Manter como está

Reporte: "Mantendo o branch <name>. Worktree preservado em <path>."

### Se o seu parceiro humano pedir para descartar o trabalho

Este caminho existe apenas como resposta a um pedido explícito para jogar o
trabalho fora. Confirme primeiro:

```
Isto vai deletar permanentemente:
- Branch <name>
- Todos os commits: <commit-list>
- Worktree em <path>

Digite 'discard' para confirmar.
```

Espere essa confirmação exata. Quando chegar:

```bash
MAIN_ROOT=$(git -C "$(git rev-parse --git-common-dir)/.." rev-parse --show-toplevel)
cd "$MAIN_ROOT"
```

Depois limpe o worktree (Step 6) e delete o branch a força:

```bash
git branch -D <feature-branch>
```

## Step 6: Limpar o workspace

**Roda para a Opção 1 e para descarte confirmado.** As Opções 2 e 3 sempre
preservam o worktree. Os dois chamadores já mudaram de diretório para a raiz do
repo principal — a remoção do worktree tem que rodar de fora do worktree — e
usam os valores `GIT_DIR`/`GIT_COMMON`/`WORKTREE_PATH` capturados no Step 2,
antes dessa mudança de diretório.

**Se `GIT_DIR == GIT_COMMON`:** repo normal, não há worktree para limpar. Pronto.

**Se `WORKTREE_PATH` estiver sob `.worktrees/` ou `worktrees/`, ou sob o diretório de worktree que as suas instruções declararem:** o Blaze
criou este worktree — a limpeza e nossa:

Rode o bloco abaixo apenas quando as duas checagens do Step 2, repetidas contra
`"$WORKTREE_PATH"` (`git -C "$WORKTREE_PATH" status --porcelain -uall` e
`find "$WORKTREE_PATH/.blaze/sdd" "$WORKTREE_PATH/.blaze/brainstorm" -mindepth 1 -maxdepth 1 -type d 2>/dev/null || true`),
não imprimirem nada (`git worktree remove` apaga `.blaze/` sem recusar):

```bash
git worktree remove "$WORKTREE_PATH"
git worktree prune  # Auto-cura: limpa registros obsoletos
```

**Se a remoção for recusada** (`contains modified or untracked files`), ou o
Step 2 tiver listado arquivos: o worktree tem arquivos que não existem em lugar
nenhum — planos não commitados, notas ou rascunhos. Pare a limpeza aqui. Deixe
o worktree, os arquivos e o branch exatamente como estão, e pergunte:

```
Merge feito e testado. Parei antes de remover o worktree, porque estes
arquivos em <path> nunca foram commitados e não existem em lugar nenhum
(não estão no histórico do git):

<file list>

a. Commitar em <branch>, depois eu removo o worktree
b. Mover para <main repo root>, depois eu removo o worktree
c. Deletar permanentemente
d. Deixar o worktree como está

Qual?
```

Aja apenas na opção escolhida. Sem resposta significa (d), deixar o worktree.
Nunca escolha (c), nunca delete por eles, e nunca descreva arquivos deletados
como recuperaveis.

Diretórios sob `.blaze/` são rascunhos locais e mockups, não commits de branch —
mova-os para `<main repo root>`, delete-os ou deixe o worktree como está; nunca
faça commit nem `git add -f` neles. Quando as duas checagens do Step 2 não
imprimirem nada, remova o worktree.

**Caso contrário:** o ambiente do host e dono deste workspace — deixe-o no
lugar. Se a sua plataforma fornecer uma ferramenta de saída do workspace, use-a.

## Referência rápida

| Opção | Merge | Push | Mantém worktree | Limpa branch |
|--------|-------|------|---------------|----------------|
| 1. Merge local | sim | - | - | sim |
| 2. Criar PR | - | sim | sim | - |
| 3. Manter como está | - | - | sim | - |
| Descarte (somente com pedido explícito) | - | - | - | sim (force) |

## Racionalizações comuns

| Desculpa | Realidade |
|--------|---------|
| "Os testes passaram antes nesta sessão" | Rode a suíte na árvore que você está prestes a integrar. Uma execução verde só prova a árvore em que rodou. |
| "Eles claramente querem o merge" | Integração e decisão do seu parceiro humano. Apresente o menu e espere. |
| "Eles parecem ter terminado esta feature — vou oferecer descartar" | O menu está completo como escrito. O descarte acontece apenas quando o seu parceiro humano pedir com todas as letras. |
| "'Sim, pode jogar fora' conta como confirmação" | Somente a palavra digitada `discard` autoriza a deleção. |
| "O PR já está no ar, então o worktree e lixo agora" | O feedback do PR e corrigido nesse worktree. Ele fica até o trabalho entrar. |
| "Este outro worktree parece obsoleto — vou limpar também" | Limpe apenas worktrees sob `.worktrees/` ou `worktrees/`, ou sob o diretório de worktree que as suas instruções declararem. Todo o resto pertence ao host. |
| "A remoção foi recusada — `--force` é só terminar a limpeza" | A recusa significa que existem arquivos que só existem naquele worktree. `--force` destrói eles permanentemente. Mostre ao seu parceiro humano e pergunte. |
| "Vou deletar antes os arquivos untracked, para a remoção funcionar sem `--force`" | Mesma perda que `--force`. `rm`, `git clean` e `git stash` são deleção aqui. Mostre a lista e pergunte. |
| "Ele disse para limpar, então isso cobre esses arquivos" | Ele pediu para limpar um worktree. Ele não viu esses arquivos. Pergunte sobre os arquivos. |
| "Eu perguntei, a pergunta foi pulada, então vou usar meu julgamento" | Uma pergunta pulada não é um sim. Mantenha os arquivos, deixe o worktree, pergunte na sua mensagem final. |
| "São apenas notas de rascunho" | Você não pode saber quanto valem. Somente o seu parceiro humano pode. |
| "Eles podem ser restaurados do histórico do git" | Arquivos nunca commitados não estão no histórico do git. Uma vez deletados, acabaram. |
| "A falha no resultado do merge provavelmente e flaky" | Um resultado de merge falhando para tudo. Branch e worktree ficam no lugar enquanto você investiga. |
| "O branch base e obviamente main" | Confirme o ponto de bifurcação ou pergunte. Fazer merge no base errado e caro de desfazer. |
| "O push foi rejeitado — force-push resolve" | Um push rejeitado significa que o remote moveu. Investigue; force-push só com pedido explícito do seu parceiro humano. |


