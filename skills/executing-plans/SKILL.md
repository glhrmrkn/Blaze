---
name: executing-plans
description: Use quando for executar um plano de implementação na sessão atual sendo você mesmo o implementador — o parceiro humano escolheu execução inline, ou não há ferramenta de subagent disponível. Cobre execução task a task, ledger de progresso, TDD por task e revisão final do branch (execute plan, implement plan, inline execution, executing plans, plano de implementação, execução inline).
---

# Executando planos

Execute o plano você mesmo, task por task, nesta sessão: sem subagent
implementador por task, sem reviewer por task. Uma revisão de contexto novo
do branch inteiro no fim.

**Por que inline:** O desenvolvimento com subagents paga um implementador novo
e um reviewer novo em cada task, cada um relendo o codebase do zero. A
execução inline paga um contexto (o seu) mais um reviewer no fim. O que ela
deixa de lado e um contexto novo por task e um segundo par de olhos por
task. Esta skill preserva o que essas duas coisas compraram, por outros
meios: o brief e a spec, o ledger e a sua memória, o TDD e o portão por
task, e o reviewer final e o segundo par de olhos.

**Princípio central:** O plano já fez o pensar. Execute-o exatamente,
prove cada passo com um teste que você viu falhar e depois passar, e deixe um
registro que sobrevive ao seu próprio esquecimento.

**Nunca na main:** se você está em `main` ou `master`, sua primeira ação e
criar um branch para este plano (veja Setup). Nenhum commit deste plano
cai na main a menos que o parceiro humano tenha pedido explicitamente a main.

**Narração:** entre chamadas de ferramenta, narre no máximo uma linha
curta — o ledger e os resultados das ferramentas carregam o registro.

**Execução continua:** não pare para falar com o parceiro humano entre
tasks. Eles escolheram execução inline para gastar menos, não para
responder "devo continuar?" depois de cada task. Execute todas as tasks do
plano sem parar.

**Rulings, não travas.** Conflitos, ambiguidades, defeitos do plano —
decida. A spec é a autoridade vinculante, o plano é o argumento dela, e o
seu julgamento resolve o que nenhuma das duas responde. Registre toda
decisão no ledger como `Ruling: <o que você decidiu> — <por que> — <o que
custa se estiver errado>` e siga em frente. Desviar do plano sem uma ruling
registrada e uma decisão tomada em segredo.

Quatro coisas te param, e apenas estas: uma operação irreversível ou
destrutiva; uma ação sensível à segurança; um efeito colateral fora deste
worktree que as normas mandam perguntar antes (um merge, um push para um
branch compartilhado, um publish); e um plano tão quebrado que todo caminho
a frente é um palpite. Para essas, pare e pergunte.

## 0. Quando usar

- Você tem um plano da skill `blaze:writing-plans` e o parceiro humano escolheu
  execução inline na passagem de bastao.
- Seu harness não tem ferramenta de subagent (no Qoder Desktop o
  equivalente e a ferramenta `Agent`; se ela não estiver disponível na
  sessão, nunca fabrique um despacho: rode o plano aqui).
- As tasks são majoritariamente independentes — a mesma precondição da
  skill `blaze:subagent-driven-development`.

Um plano totalmente especificado torna a execução inline uma transcrição
mais testes: roda bem em um modelo de sessão de nível medio, e o único
lugar onde o modelo mais capaz paga o custo e a revisão final, que esta
skill despacha separadamente. Diga isso ao parceiro humano quando ele
escolher inline.

Prefira a skill `blaze:subagent-driven-development` quando o parceiro humano
quiser um portão de review em cada task, ou quando o plano for longo o
bastante para que as tasks finais rodem sobre um contexto comprimido.
Execução inline sobre um plano longo ainda funciona — o ledger é o que a
torna recuperável — mas as ultimas tasks recebem a menor parte de você.

## 1. O processo

```dot
digraph process {
    rankdir=TB;

    subgraph cluster_per_task {
        label="Por task";
        "task-start: brief + BASE; ler o brief" [shape=box];
        "Executar os passos em ordem: TDD, rodar toda verificação, ler toda saída" [shape=box];
        "A saída do passo bate com o Expected do plano?" [shape=diamond];
        "Plano errado? Rule e ledger. Código errado? systematic-debugging" [shape=box];
        "Commitar como os passos de commit do plano mandam" [shape=box];
        "Contrato de conclusão cumprido?" [shape=diamond];
        "task-done: rodar testes, registrar o resultado no ledger; marcar a tarefa como concluída" [shape=box];
    }

    "Setup: worktree, workspace + ledger, ler plano + spec, varredura pre-flight" [shape=box];
    "Ainda restam tasks?" [shape=diamond];
    "Revisão final do branch inteiro (reviewer novo se houver)" [shape=box];
    "Reclassificar, depois: Critical/Important → UMA passada de correção, cada correção RED→GREEN + suíte verde; Minor → ledger" [shape=box];
    "Revisão final limpa: apagar o workspace deste plano" [shape=box];
    "Usar a skill blaze:finishing-a-development-branch" [shape=box style=filled fillcolor=lightgreen];

    "Setup: worktree, workspace + ledger, ler plano + spec, varredura pre-flight" -> "task-start: brief + BASE; ler o brief";
    "task-start: brief + BASE; ler o brief" -> "Executar os passos em ordem: TDD, rodar toda verificação, ler toda saída";
    "Executar os passos em ordem: TDD, rodar toda verificação, ler toda saída" -> "A saída do passo bate com o Expected do plano?";
    "A saída do passo bate com o Expected do plano?" -> "Plano errado? Rule e ledger. Código errado? systematic-debugging" [label="não"];
    "Plano errado? Rule e ledger. Código errado? systematic-debugging" -> "Executar os passos em ordem: TDD, rodar toda verificação, ler toda saída";
    "A saída do passo bate com o Expected do plano?" -> "Commitar como os passos de commit do plano mandam" [label="sim, último passo"];
    "Commitar como os passos de commit do plano mandam" -> "Contrato de conclusão cumprido?";
    "Contrato de conclusão cumprido?" -> "Executar os passos em ordem: TDD, rodar toda verificação, ler toda saída" [label="não - concluir a task"];
    "Contrato de conclusão cumprido?" -> "task-done: rodar testes, registrar o resultado no ledger; marcar a tarefa como concluída" [label="sim"];
    "task-done: rodar testes, registrar o resultado no ledger; marcar a tarefa como concluída" -> "Ainda restam tasks?";
    "Ainda restam tasks?" -> "task-start: brief + BASE; ler o brief" [label="sim"];
    "Ainda restam tasks?" -> "Revisão final do branch inteiro (reviewer novo se houver)" [label="não"];
    "Revisão final do branch inteiro (reviewer novo se houver)" -> "Reclassificar, depois: Critical/Important → UMA passada de correção, cada correção RED→GREEN + suíte verde; Minor → ledger";
    "Reclassificar, depois: Critical/Important → UMA passada de correção, cada correção RED→GREEN + suíte verde; Minor → ledger" -> "Revisão final limpa: apagar o workspace deste plano";
    "Revisão final limpa: apagar o workspace deste plano" -> "Usar a skill blaze:finishing-a-development-branch";
}
```

## 2. Setup

Garanta que o trabalho aconteca em um workspace isolado: use a skill
`blaze:using-git-worktrees` para criar um ou verificar o que já existe. Nunca
comece a implementação em um branch main/master sem o consentimento
explícito do parceiro humano.

**Branch antes da primeira edição.** Rode `git branch --show-current`. Se
imprimir `main` ou `master`, crie um branch para este plano antes de
tocar em qualquer arquivo (um worktree via skill `blaze:using-git-worktrees`, ou
ao menos `git switch -c <plan-file-basename>`), e faça todos os commits
ali. Isso não é uma parada: não precisa de permissão, então faça e siga.
Commite na main apenas quando o parceiro humano disser em palavras que
sim. "Execute o plano", "implemente" e "pode seguir" são pedidos para
fazer o trabalho, não consentimento para coloca-lo na main. Nomeie o
branch na sua mensagem final.

A memória da conversa não sobrevive a uma compactação. Um executor inline
que perde o lugar reimplementa tasks cujos commits já existem — a mesma
falha de um controlador que os despacha de novo, paga no seu próprio
contexto. Registre o progresso em um arquivo de ledger, não só nas tasks.
A lista de tarefas do Qoder é uma visão ao vivo; o ledger é o registro.

O workspace e o ledger são compartilhados com a skill
`blaze:subagent-driven-development` — mesmo diretório, mesmo formato — para que
um plano possa trocar de executor no meio do caminho e o novo continue a
partir do mesmo ledger.

- Cada plano tem um workspace próprio: no início da skill, rode
  `bash ../subagent-driven-development/scripts/sdd-workspace PLAN_FILE`
  pelo caminho absoluto do script (por exemplo
  `${QODER_PLUGIN_ROOT}/skills/subagent-driven-development/scripts/sdd-workspace`),
  a partir do working tree em que você está executando — ele imprime o
  diretório git-ignored do plano
  (`<repo-root>/.blaze/sdd/<plan-basename>/`), onde mora todo o
  artefato DESTE plano: ledger, briefs, pacotes de revisão. O diretório
  de outro plano nunca e seu para ler ou escrever.
- Verifique o ledger deste plano em `<workspace>/progress.md`. Se a
  primeira linha nomear o seu arquivo de plano, as tasks com uma linha
  `Task <N>: complete` estão DONE — não as refaca; retome na primeira
  task sem essa linha. Os commits delas existem no git mesmo quando o
  seu contexto não lembra de te-los feito: depois da compactação, confie
  no ledger e no `git log` acima da sua própria recollection. Um ledger
  cuja primeira linha nomeia outro arquivo de plano e o progresso de
  outro plano: deixe-o e comece o seu, do zero.
- Crie o ledger com a identidade dele na primeira linha:
  `# SDD ledger — plan: <plan file path>`.
- `git clean -fdx` destrói o workspace (e um scratch git-ignored); se isso
  acontecer, recupere as tasks concluídas pelo `git log`. Rulings e minors
  adiados não estão no git: são perdidos.

Leia o plano uma vez, anote o contexto e as Global Constraints, e crie uma
task na lista do Qoder por task do plano. Se o plano nomear uma Spec,
leia-a também: a spec é a autoridade de que o plano argumenta, e os
conflitos internos do plano se resolvem contra ela. Um plano sem spec
alcançável ganha uma nota no ledger dizendo isso — rulings feitas sem ela
são provisorias.

**SUB-SKILL Obrigatória:** carregue agora a skill `blaze:tdd`, antes da Task 1.
Ela governa cada passo de cada task abaixo; um plano cujos passos já
dizem "escreva primeiro o teste que falha" não dispensa você de le-la.

Antes da Task 1, varra o plano em busca de conflitos entre tasks. Os
blocos Interfaces do plano dizem onde olhar: para cada task que consome o
que uma task anterior produz, uma linha de ledger — as duas tasks, o que
uma produz contra o que a outra consome, e o que você encontrou. Tasks que
não compartilham nada não ganham linha; um plano cujas tasks não
compartilham nada ganha a linha única
`Pre-flight: no shared interfaces`. Rule sobre cada conflito que uma
linha traga, com a spec como autoridade vinculante, registre a ruling ao
lado da linha e comece a Task 1. O próprio texto de cada task e conferido
quando você le o brief dela, não aqui.

### Como iniciar (Git Bash no Windows)

Os scripts são sh POSIX e rodam no Git Bash do Windows. Pre-requisitos:

- um repositório git com pelo menos um commit (o `sdd-repo` recusa um repo
  sem commit);
- um arquivo de plano em markdown no working tree;
- o working tree onde a execução acontece (os scripts entram no repo com
  `cd` e `git -C`, nunca com prefixo de caminho absoluto).

Estrutura do workspace (criada sozinha pelo `sdd-workspace`):

```
<repo-root>/.blaze/sdd/<plan-basename>/
  plan-path                        # marcador de dono do workspace
  progress.md                      # o ledger
  task-<N>-brief.md                # brief de cada task
  task-<N>-report.md               # relatório do implementador
  task-<N>-tests.log               # saída completa dos testes
  review-<base7>..<head7>.diff     # pacote de revisão
```

Sequência tipica, a partir do working tree do projeto:

```
bash "${QODER_PLUGIN_ROOT}/skills/executing-plans/scripts/task-start" PLANO N
# ... executa os passos da task ...
bash "${QODER_PLUGIN_ROOT}/skills/executing-plans/scripts/task-done" PLANO N BASE -- npm test
```

Notas de operação:

- Os scripts não tem extensão e são chamados por `bash <caminho>`; não
  dependem de `jq` nem de `python`.
- Os títulos de task no plano precisam da palavra literal `Task` (ex.:
  `### Task 1: ...`), mesmo em um plano escrito em português.
- Caminhos de plano: relativo ao working tree ou absoluto, sempre com barras
  para frente. O `task-brief` passa o caminho do plano por `ENVIRON`, então
  barras invertidas no caminho podem ser embaralhadas.

## 3. O loop de tasks

Tudo que você imprime, e todo resultado de ferramenta, permanece residente
no seu contexto pelo resto da sessão. Redirecione a saída longa de testes
para um arquivo no workspace e leia a cauda; leia um brief, não o plano
inteiro.

### 1. Pegue a task

- Rode `bash scripts/task-start PLAN_FILE N` desta skill pelo caminho
  absoluto do script, a partir do working tree em que você está
  executando. Ele imprime o caminho do brief e o BASE (o commit de que o
  range da task e cortado) em uma chamada só. Leia o brief de todas as
  tasks, inclusive das que você lembra do setup: o que você lembra e um
  resumo, o brief tem os valores exatos, as assinaturas e os casos de
  teste.
- Marque a task como em andamento na lista de tarefas do Qoder.

Toda chamada de ferramenta é um turno que relê o seu contexto inteiro. A
contabilidade viaja junto com o trabalho — um append no ledger na mesma
chamada do commit, nunca em uma chamada só dela.

### 2. Execute os passos

Os passos do plano já estão em ordem RED-GREEN; siga nessa ordem sob a
skill `blaze:tdd`, carregada no setup. O código de um passo de teste é escrito
primeiro e rodado primeiro. Ver o teste falhar é um passo, não uma
formalidade — um teste que passa antes da implementação existir e um
achado sobre o teste.

Todo passo que roda um comando tem uma linha `Expected:`. Rode o comando,
leia a saída e compare. Três desfechos:

- **Bate.** Próximo passo.
- **O código está errado.** Use a skill `blaze:systematic-debugging`. Encontre
  a causa; nunca remende o sintoma para a saída do passo bater.
- **O plano está errado** — um passo contradiz a spec, uma interface de
  uma task anterior não bate com o que esta task consome, um comando que
  não pode funcionar. Rule sobre a menor mudança que satisfaca a spec,
  registre no ledger como
  `Task <N>: Ruling: <achado> — <o que você decidiu e por que>` e continue.
  A ruling e carregada, não lembrada: tasks posteriores que tocam a mesma
  interface a leem do ledger.

Commite como os passos de commit do plano mandam. Uma task que abrange
vários commits e normal; o BASE e de que o range de review e cortado,
nunca `HEAD~1`.

### 3. O contrato de conclusão

Antes da linha de ledger de uma task, tudo abaixo e verdadeiro, com
evidência nesta sessão — não inferido de um diff que parece certo:

- Todo teste nomeado no brief existe e rodou nesta task, e você leu a
  saída.
- A rodagem final de testes da task passou — `task-done` e essa rodagem,
  e ela escreve o comando, o status de saída, a linha de resumo e o nome
  do arquivo de log na linha do ledger.
- Toda linha `Expected:` do brief foi comparada com saída real.
- Todo desvio do brief tem uma linha `Ruling:` no ledger.

**SUB-SKILL Obrigatória:** a skill `blaze:verification-before-completion`
governa a declaração. Se algum item falta, a task não está completa:
termine-a.

### 4. Conclua a task

Rode `bash scripts/task-done PLAN_FILE N BASE -- <comando de teste>` desta
skill pelo caminho absoluto do script, a partir do working tree em que
você está executando, com o comando de teste que o brief nomeia para a
task inteira. Ele roda os testes, guarda a saída completa no workspace,
imprime a cauda e — somente se eles passarem — acrescenta a linha de
conclusão ao ledger:

`Task <N>: complete (commits <base7>..<head7>, tests: <command> → exit 0 — <last line> (log: task-<N>-tests.log))`

Uma rodagem que falha não registra nada; a task não está completa. Quando
registra, marque a task como concluída na lista de tarefas do Qoder e pegue
a próxima.

## 4. Revisão final

Antes do pacote de revisão, termine as seções de fechamento do plano. O
brief da última task termina no primeiro título de nível de plano depois
dela (o `task-brief` o nomeia), então nada dali para frente está em
qualquer brief. Leia essas seções e rode toda verificação que elas
nomeiam, comparando cada linha `Expected:`; corrija qualquer falha como
se fosse um passo que falhou antes de montar o pacote. Notas de autoria do
plano (auto-revisão, passagem de execução) não são passos.

Rode `bash ../subagent-driven-development/scripts/review-package PLAN_FILE MERGE_BASE HEAD`
pelo caminho absoluto do script, a partir do working tree em que você está
executando (MERGE_BASE = o commit de que o branch comecou, por exemplo
`git merge-base main HEAD`) e revise a partir do arquivo que ele imprime.

**Com ferramenta de subagent:** despache o reviewer no modelo mais capaz
disponível — a revisão do branch inteiro é uma task de julgamento — usando
o [code-reviewer.md](../requesting-code-review/code-reviewer.md) da skill
`blaze:requesting-code-review`, com o caminho do pacote, os caminhos do plano e
da spec, a seção Review Focus do plano na verbatim se ela existir (as
classes de entrada e os modos de falha que os testes do plano não
exercitam — o reviewer verifica cada um de propósito), e um ponteiro para
as linhas `Ruling:` do ledger para que ele possa pesar as decisões que
você tomou. Especifique o modelo explicitamente; um modelo omitido herda
o da sessão, que pode não ser o mais capaz. Este é o único contexto novo
que a execução inteira compra. Não pule, e não substitua pela sua própria
leitura do diff.

**Sem ferramenta de subagent:** leia o code-reviewer.md e faça essa
revisão você mesmo contra o pacote, como uma passada separada depois da
última linha de ledger da task. Escreva
`Final review: self-review (no subagent tool)` no ledger e diga isso na
sua mensagem final: uma auto-revisão do autor e mais fraca que um
reviewer novo, e o parceiro humano decide se isso basta antes do merge.

Ordene os achados antes de agir sobre qualquer um deles. Os rótulos de
severidade do reviewer são conselho; o portão e seu. A lista "Declined to
judge" dele também e sua: cada linha ali é uma ruling que você faz e
registra, exatamente como um conflito de plano —
`Final: Ruling: <comportamento que o reviewer deixou de julgar> — <o que
uma pessoa razoável usando este software recebe, e por que isso se
mantém ou por que agora é um achado> — <custo se errado>`. Reclassifique
primeiro, por efeito: a spec é um documento de visão, e a nota de um
achado e o que uma pessoa razoável usando este software recebe se aquilo
for para o ar, não se a spec nomeia a entrada que o dispara — um reviewer
que deixou um achado em Minor porque a spec calava classificou a spec, não
o efeito. Depois:

- **Critical e Important** entram na passada de correção.
- **Minor** vai para o ledger como `Final: minor (deferred): <one-liner>`
  e para a sua mensagem final em "Minors adiados". Minors nunca entram na
  passada de correção, e nunca viram rulings — uma ruling é uma decisão
  sobre um conflito, não uma nota de que você recusou um polimento.

Corrija você mesmo os achados Critical e Important — você e o implementador
aqui — em UMA passada. Cada correção e verificada por TDD, não por um
segundo reviewer: escreva o teste que reproduz o achado, veja o teste
falhar, veja passar, e depois rode a suíte inteira. Registre cada uma no
ledger como
`Final: fixed <finding> — <test name> RED→GREEN, suíte <N>/<N>`. Uma
correção sem um teste que falhou antes não está verificada; uma suíte que
não fica verde depois da passada significa que a passada não acabou. Não
despache uma re-review: ela releria um diff cujos testes de cobertura já
respondem "tratado" e cuja rodagem de suíte já responde "não quebrou
nada".

Um achado que você decide não corrigir é uma ruling —
`Final: Ruling: <finding> — <por que o código se mantém> — <custo se
errado>` — e chega ao parceiro humano na lista de rulings. Não existe
segunda passada de correção.

## 5. Encerramento

Antes de apagar qualquer coisa, reuna na sua mensagem final, em "Rulings
que eu fiz", toda linha de ledger que contenha `Ruling:`, na ordem em que
você as fez, cada uma com o que custa se estiver errada, e toda linha
`minor (deferred)` em "Minors adiados". As duas listas são exaustivas. A
sua mensagem final é o único lugar onde as decisões que você tomou em
nome do parceiro humano — e os achados que você escolheu não tratar —
chegam até ele.

Quando a revisão final estiver limpa e suas correções estiverem
commitadas, apague o diretório de workspace deste plano — o histórico do
git é o registro agora. Diretórios irmãos pertencem a outros planos; não
encoste neles.

Use a skill `blaze:finishing-a-development-branch`.

## 6. Raciocinios comuns

| Desculpa | Realidade |
|--------|---------|
| "Mandaram implementar, e o repo está na main, então main serve" | O pedido e para fazer o trabalho, não para escolher onde coloca-lo. Faça branch primeiro; o merge e quando ele quiser. |
| "Eu lembro o que a Task N diz" | você lembra um resumo. O brief tem os valores exatos. Leia. |
| "O código do plano está certo, pula o teste falhar" | Um teste que você nunca viu falhar não prova nada. E um passo. Rode. |
| "Vou rodar a suíte inteira no final em vez de passo a passo" | As rodagens por passo são como você descobre qual passo quebrou. A rodagem de fim de task é o contrato, não um substituto. |
| "O plano está errado aqui, vou fazer a coisa certa" | Faça a coisa certa e registre a ruling. Desvio não registrado e decisão tomada em segredo. |
| "Escrevo as linhas do ledger depois de algumas tasks" | A compactação não espera um momento conveniente. Uma linha por task, na mesma mensagem do commit. |
| "Vou confirmar com você antes da próxima task" | Eles escolheram inline para gastar menos. Confirmações gastam o tempo deles. So as quatro paradas param você. |
| "Eu li meu próprio diff com atenção; o reviewer final é redundante" | Mesmo autor, mesmos pontos cegos. O reviewer é o único contexto novo que esta execução compra. |
| "Os testes deviam passar, a mudança era trivial" | "Deviam" não é evidência. O contrato exige o comando e a saída dele. |
| "Subagents são lentos e caros, vou pular a revisão final também" | O inline já removeu os reviewers por task. Uma revisão do branch inteiro é o piso, não o teto. |
| "O reviewer disse Minor, então e Minor" | O rótulo classificou o silêncio da spec. Classifique o que a pessoa recebe. Reclassifique e depois coloque o portão. |
| "A correção é óbvia, não precisa de um teste falhando antes" | O teste que falha é a única prova de que o achado era real e de que agora sumiu. Sem ele você tem um diff é uma esperança. |
| "Vou corrigir os minors também enquanto estou nisso" | Cada minor que você corrige é um testee, uma correção e uma rodagem de suíte que o parceiro não pediu. Registre; o parceiro decide. |


