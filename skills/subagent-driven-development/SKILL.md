---
name: subagent-driven-development
description: Use quando for executar planos de implementação com tasks independentes na sessão atual, despachando um subagent implementador novo por task, um review de task depois de cada uma e uma revisão ampla do branch inteiro no fim. Use a ferramenta Agent do Qoder (subagent, dispatch, implementer, task review, plan execution, code review).
---

# Desenvolvimento com subagents

Execute o plano despachando um subagent implementador novo por task, um
review de task (conformidade com a spec + qualidade de código) depois de
cada uma, e uma revisão ampla do branch inteiro no fim.

**Por que subagents:** Você delega tasks a agents especializados com
contexto isolado. Precificando as instruções e o contexto deles, você
garante que continuem focados e acertem a task. Eles nunca devem herdar o
contexto ou o histórico da sua sessão — você constrói exatamente o que
eles precisam. Isso também preserva o seu próprio contexto para o
trabalho de coordenação.

**Princípio central:** Subagent novo por task + review de task (spec +
qualidade) + revisão final ampla = qualidade alta, iteração rápida

**Narração:** entre chamadas de ferramenta, narre no máximo uma linha
curta — o ledger e os resultados das ferramentas carregam o registro.

**Execução continua:** não pare para falar com o parceiro humano entre
tasks. Execute todas as tasks do plano sem parar. As únicas razões para
parar são as quatro nomeadas abaixo, ou todas as tasks concluídas. "Devo
continuar?" e resumos de progresso gastam o tempo deles — eles pediram
para você executar o plano, então execute.

**Rulings, não travas.** Um plano em andamento não espera por um humano.
Conflitos, ambiguidades, defeitos do plano, um limite que você teria
pedido para ultrapassar — decida. A spec é a autoridade vinculante, o
plano é o argumento dela, e o seu julgamento resolve o que nenhuma das
duas responde. Registre toda decisão no ledger como
`Ruling: <o que você decidiu> — <por que> — <o que custa se estiver
errado>` e siga em frente. Uma ruling errada custa retrabalho que o
parceiro humano vê e desfaz; uma sessão parada em uma pergunta custa o
dia inteiro dele e não compra nada.

Quatro coisas te param, e apenas estas: uma operação irreversível ou
destrutiva; uma ação sensível à segurança; um efeito colateral fora deste
worktree que as normas mandam perguntar antes (um merge, um push para um
branch compartilhado, um publish); e um plano tão quebrado que todo caminho
a frente é um palpite. Para essas, pare e pergunte.

## 0. Quando usar

```dot
digraph when_to_use {
    "Tem plano de implementação?" [shape=diamond];
    "Tasks majoritariamente independentes?" [shape=diamond];
    "Parceiro escolheu inline, ou não há ferramenta de subagent?" [shape=diamond];
    "subagent-driven-development" [shape=box];
    "executing-plans" [shape=box];
    "Execução manual ou brainstorm primeiro" [shape=box];

    "Tem plano de implementação?" -> "Tasks majoritariamente independentes?" [label="sim"];
    "Tem plano de implementação?" -> "Execução manual ou brainstorm primeiro" [label="não"];
    "Tasks majoritariamente independentes?" -> "Parceiro escolheu inline, ou não há ferramenta de subagent?" [label="sim"];
    "Tasks majoritariamente independentes?" -> "Execução manual ou brainstorm primeiro" [label="não - muito acopladas"];
    "Parceiro escolheu inline, ou não há ferramenta de subagent?" -> "executing-plans" [label="sim"];
    "Parceiro escolheu inline, ou não há ferramenta de subagent?" -> "subagent-driven-development" [label="não"];
}
```

**vs. Executing Plans (inline):**
- Subagent novo por task (sem poluição de contexto) em vez de um único
  contexto fazendo todas as tasks
- Review depois de cada task (conformidade com a spec + qualidade de
  código) em vez de só no fim
- Custa um contexto novo por task e por review; o inline custa um contexto
  mais um reviewer final
- Os dois rodam nesta sessão, compartilham o mesmo workspace e ledger do
  plano e nunca param entre tasks

## 1. O processo

```dot
digraph process {
    rankdir=TB;

    subgraph cluster_per_task {
        label="Por task";
        "Despachar subagent implementador (./implementer-prompt.md)" [shape=box];
        "O implementador faz perguntas?" [shape=diamond];
        "Responder as perguntas, fornecer contexto" [shape=box];
        "O implementador implementa, testa, commita, faz auto-revisão" [shape=box];
        "Gerar o pacote de revisão, despachar o task reviewer (./task-reviewer-prompt.md)" [shape=box];
        "Spec [OK] e qualidade aprovadas?" [shape=diamond];
        "Fix loop: ler references/fix-loop.md antes de cada rodada" [shape=box];
        "Acrescentar a conclusão ao ledger, marcar a task como concluída" [shape=box];
    }

    "Setup: worktree, verificar ledger, ler plano, revisão pre-flight" [shape=box];
    "Ainda restam tasks?" [shape=diamond];
    "Revisão final e encerramento: ler references/final-review.md" [shape=box];
    "Revisão final limpa: apagar o workspace deste plano" [shape=box];
    "Usar a skill blaze:finishing-a-development-branch" [shape=box style=filled fillcolor=lightgreen];

    "Setup: worktree, verificar ledger, ler plano, revisão pre-flight" -> "Despachar subagent implementador (./implementer-prompt.md)";
    "Despachar subagent implementador (./implementer-prompt.md)" -> "O implementador faz perguntas?";
    "O implementador faz perguntas?" -> "Responder as perguntas, fornecer contexto" [label="sim"];
    "Responder as perguntas, fornecer contexto" -> "O implementador implementa, testa, commita, faz auto-revisão";
    "O implementador faz perguntas?" -> "O implementador implementa, testa, commita, faz auto-revisão" [label="não"];
    "O implementador implementa, testa, commita, faz auto-revisão" -> "Gerar o pacote de revisão, despachar o task reviewer (./task-reviewer-prompt.md)";
    "Gerar o pacote de revisão, despachar o task reviewer (./task-reviewer-prompt.md)" -> "Spec [OK] e qualidade aprovadas?";
    "Spec [OK] e qualidade aprovadas?" -> "Acrescentar a conclusão ao ledger, marcar a task como concluída" [label="sim"];
    "Spec [OK] e qualidade aprovadas?" -> "Fix loop: ler references/fix-loop.md antes de cada rodada" [label="não"];
    "Fix loop: ler references/fix-loop.md antes de cada rodada" -> "Acrescentar a conclusão ao ledger, marcar a task como concluída" [label="tratado, ou estacionado no limite"];
    "Acrescentar a conclusão ao ledger, marcar a task como concluída" -> "Ainda restam tasks?";
    "Ainda restam tasks?" -> "Despachar subagent implementador (./implementer-prompt.md)" [label="sim"];
    "Ainda restam tasks?" -> "Revisão final e encerramento: ler references/final-review.md" [label="não"];
    "Revisão final e encerramento: ler references/final-review.md" -> "Revisão final limpa: apagar o workspace deste plano";
    "Revisão final limpa: apagar o workspace deste plano" -> "Usar a skill blaze:finishing-a-development-branch";
}
```

## 2. Setup

Garanta que o trabalho aconteca em um workspace isolado: use a skill
`blaze:using-git-worktrees` para criar um ou verificar o que já existe. Nunca
comece a implementação em um branch main/master sem o consentimento
explícito do parceiro humano.

Antes de despachar a Task 1, leia
[references/branch-guard.md](references/branch-guard.md) e siga-o.

A memória da conversa não sobrevive a uma compactação. Em sessões reais,
controladores que perderam o lugar re-despacharam sequências inteiras de
tasks já concluídas — a falha mais cara já observada. Registre o progresso
em um arquivo de ledger, não só nas tasks.

- Cada plano tem um workspace próprio: no início da skill, rode
  `bash scripts/sdd-workspace PLAN_FILE` pelo caminho absoluto do script
  (por exemplo
  `${QODER_PLUGIN_ROOT}/skills/subagent-driven-development/scripts/sdd-workspace`),
  a partir do working tree em que você está executando — ele imprime o
  diretório git-ignored do plano (sob `<repo-root>/.blaze/sdd/`),
  onde mora todo o artefato DESTE plano: ledger, briefs, relatórios,
  pacotes de revisão. O diretório de outro plano nunca e seu para ler ou
  escrever.
- Verifique o ledger deste plano em `<workspace>/progress.md`. Se existir,
  leia [references/resuming.md](references/resuming.md) antes de qualquer
  outra coisa: ele diz de quem é o ledger e onde retomar.
- Crie o ledger com a identidade dele na primeira linha:
  `# SDD ledger — plan: <plan file path>`.
- O ledger é o seu mapa de recuperação: os commits que ele nomeia
  existem no git mesmo quando o seu contexto não lembra de te-los criado.
  Depois da compactação, confie no ledger e no `git log` acima da sua
  própria recollection.
- `git clean -fdx` destrói o workspace (e um scratch git-ignored); se isso
  acontecer, recupere as tasks concluídas pelo `git log`. Rulings e minors
  adiados não estão no git: são perdidos.

Leia o plano uma vez, anote o contexto e as Global Constraints, e crie uma
task na lista do Qoder por task do plano. Se o plano nomear uma Spec,
leia-a também: a spec é a autoridade de que o plano argumenta, e os
conflitos internos do plano se resolvem contra ela. Um plano sem spec
alcançável ganha uma nota no ledger dizendo isso — rulings feitas sem ela
são provisorias.

Antes de despachar a Task 1, leia
[references/preflight.md](references/preflight.md) e rode a varredura de
conflitos que ele descreve. A tabela e as rulings vão para o ledger.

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
bash "${QODER_PLUGIN_ROOT}/skills/subagent-driven-development/scripts/task-brief" PLANO N
# ... despacha o implementador com a ferramenta Agent ...
bash "${QODER_PLUGIN_ROOT}/skills/subagent-driven-development/scripts/review-package" PLANO BASE HEAD
```

Notas de operação:

- Os scripts não tem extensão e são chamados por `bash <caminho>`; não
  dependem de `jq` nem de `python`.
- Os títulos de task no plano precisam da palavra literal `Task` (ex.:
  `### Task 1: ...`), mesmo em um plano escrito em português.
- Caminhos de plano: relativo ao working tree ou absoluto, sempre com barras
  para frente. O `task-brief` passa o caminho do plano por `ENVIRON`, então
  barras invertidas no caminho podem ser embaralhadas.

## 3. Seleção de modelo

Use o modelo menos poderoso que da conta com cada papel, para economizar
custo e aumentar velocidade.

**Tasks de implementação mecânicas** (funções isoladas, specs claras, 1-2
arquivos): use um modelo rápido e barato. A maioria das tasks de
implementação e mecânica quando o plano está bem especificado.

**Tasks de integração e julgamento** (coordenação de vários arquivos,
casamento de padrões, debug): use um modelo padrão.

**Tasks de arquitetura e design**: use o modelo mais capaz disponível. A
revisão final do branch inteiro e uma delas — despache-a no modelo mais
capaz disponível, não no modelo padrão da sessão.

**Tasks de review**: escolha o modelo com o mesmo julgamento, dimensionado
pelo tamanho, complexidade e risco do diff. Um diff pequeno e mecânico não
precisa do modelo mais capaz; uma mutação sutil de concorrência precisa.
Re-reviews com escopo de diffs pequenos de correção usam um nível barato
a medio.

**Escalada do fix loop (rodadas 4-5)**: use um modelo pelo menos um nível
acima do implementador que travou.

**Sempre especifique o modelo explicitamente ao despachar um subagent.**
Um modelo omitido herda o da sua sessão — muitas vezes o mais capaz e o
mais caro — o que sabota esta seção em silêncio.

**Contagem de turnos vence o preço por token.** Tempo de relogio e custo
de contexto escalam com quantos turnos um subagent leva, e os modelos
mais baratos rotineiramente gastam 2-3x os turnos em trabalho de vários
passos — custando mais no total. Use um modelo de nível medio como piso
para reviewers e para implementadores trabalhando a partir de descrições
em prosa. Quando o texto do plano da task contém o código completo a
escrever, a implementação e transcrição mais testes: use o nível mais
barato para esse implementador. Correções mecânicas de arquivo único
também usam o nível mais barato.

**Sinais de complexidade da task (tasks de implementação):**
- Toca 1-2 arquivos com spec completa → modelo barato
- Toca vários arquivos com concerns de integração → modelo padrão
- Exige julgamento de design ou compreensão ampla do codebase → modelo
  mais capaz

## 4. O loop de tasks

**Trabalho pequeno e do mesmo formato:** quando o plano lista várias
edições pequenas do mesmo tipo em vários arquivos, leia
[references/batching.md](references/batching.md) antes de despacha-las.

Tudo que você cola em um prompt de despacho — e tudo que um subagent
imprime de volta — permanece residente no seu contexto pelo resto da
sessão e e relido em cada turno posterior. Entregue artefatos como
arquivos.

**Esperando por subagents despachados:** nunca faa polling em uma interface
de espera com timeouts curtos, e nunca fique em uma espera silenciosa e
sem fim também. Enquanto houver trabalho local — atualizações do ledger,
empacotar a próxima revisão, ler relatórios — continue trabalhando; os
resultados dos filhos chegam sozinhos. Quando você estiver genuinamente
ocioso, espere em trechos limitados (cinco a dez minutos, onde a sua
plataforma permitir) e, entre trechos, poste uma linha de status e
reconcilie os filhos vivos: liste-os e persiga qualquer um que tenha
terminado sem reportar. Um trecho limitado preserva quase toda a
eficiência de uma espera longa e garante que um filho travado ou perdido
seja notado em minutos, não no fim da sessão.

### 1. Despache o implementador

Registre o BASE (`git rev-parse HEAD`) antes de despachar — o pacote de
revisão e os diffs das rodadas de correção dependem dele.

- **Brief da task:** antes de despachar um implementador, rode
  `bash scripts/task-brief PLAN_FILE N` desta skill pelo caminho absoluto
  do script, a partir do working tree em que você está executando — ele
  escreve o cabeçalho do plano (cujas Global Constraints vinculam toda
  task) e o texto completo da task em um arquivo com nome único e
  imprime o caminho. Componha o despacho de modo que o brief continue a
  única fonte de requisitos. Seu despacho deve conter: (1) uma linha
  sobre onde está task se encaixa no projeto; (2) o caminho do brief,
  introduzido como "leia isto primeiro — são os seus requisitos, com os
  valores exatos para usar na verbatim"; (3) interfaces e decisões das
  tasks anteriores que o brief não pode saber; (4) sua resolução de
  qualquer ambiguidade que você notou no brief; (5) o caminho do arquivo
  de relatório e o contrato do relatório. Valores exatos (números,
  strings magicas, assinaturas, casos de teste) aparecem somente no brief.
  Nunca faça um subagent ler o arquivo de plano inteiro.
- **Arquivo de relatório:** nomeie o arquivo de relatório do implementador
  a partir do brief (brief `…/task-N-brief.md` → relatório
  `…/task-N-report.md`) e coloque o caminho no prompt de despacho. O
  implementador escreve o relatório completo ali e devolve somente status,
  commits, um resumo de testes de uma linha e concerns.
- Um prompt de despacho descreve uma task, não o histórico da sessão. Não
  cole resumos acumulados de tasks anteriores ("estado depois das Tasks
  1-3") em despachos posteriores — um despacho de uma sessão real chegou a
  42k chars dos quais 99% era histórico colado. Um subagent novo precisa
  da sua task, das interfaces que ela toca e das global constraints.
  Nada mais.
- O despacho carrega o contrato de não despachar subagents (ele está no
  template do implementador): o implementador nunca despacha subagents —
  nem ajudantes, e nunca um reviewer. O review chega de você, depois do
  relatório. Em sessões reais, cada reviewer que um worker gerou
  duplicava o review de task que o controlador já despachava — uma
  vaga extra de review por task.
- Se uma task anterior estacionou um achado na área que esta task toca,
  carregue no despacho um ponteiro para aquela entrada do ledger.
- Registre a identidade do agent do implementador a partir do resultado do
  despacho — as rodadas 1-3 do fix-loop retomam esse agent.
- Nunca despache vários subagents de implementação em paralelo
  (conflitos).

Template: [implementer-prompt.md](implementer-prompt.md)

### 2. Trate o relatório

Subagents implementadores reportam um de quatro status. Trate cada um
adequadamente:

**DONE:** Gere o pacote de revisão (`bash scripts/review-package PLAN_FILE BASE HEAD`
pelo caminho absoluto do script, a partir do working tree em que você está
executando — ele imprime o caminho único do arquivo que escreveu; o BASE e
o commit que você registrou antes de despachar o implementador — nunca
`HEAD~1`, que descarta silenciosamente todos os commits de uma task com
vários commits) e depois despache o task reviewer com o caminho
impresso.

**Qualquer outro status** (DONE_WITH_CONCERNS, NEEDS_CONTEXT, BLOCKED):
leia [references/handling-reports.md](references/handling-reports.md) e
siga-o, toda vez que receber um.

Se o implementador fizer perguntas — antes de começar ou no meio da task —
responda com clareza e completude, forneça contexto adicional se preciso e
não apresse a implementação.

### 3. Revise a task

Reviews por task são portões com escopo de task. A revisão ampla acontece
uma vez, na revisão final do branch inteiro. Nunca pule o review de task, e
nunca aceite um relatório que falte com qualquer um dos dois vereditos —
conformidade com a spec E qualidade da task são obrigatórios. A
auto-revisão do implementador nunca substitui o review de task; os dois
são necessários.

- Entregue o diff ao reviewer como arquivo: rode
  `bash scripts/review-package PLAN_FILE BASE HEAD` desta skill pelo
  caminho absoluto do script, a partir do working tree em que você está
  executando, e passe ao reviewer o caminho que ele imprime (ou, sem
  bash: `git log`, `git diff --stat`, e `git diff -U10` do range,
  redirecionados para um arquivo com nome único). A saída nunca entra no
  seu próprio contexto, e o reviewer vê a lista de commits, o resumo de
  stat e o diff completo com contexto em uma única chamada de Read. Use
  o BASE que você registrou antes de despachar o implementador — nunca
  `HEAD~1`, que trunca silenciosamente tasks com vários commits. Nunca
  despache um task reviewer sem arquivo de diff.
- **Entradas do reviewer:** o task reviewer recebe três caminhos — o
  mesmo arquivo de brief, o arquivo de relatório e o pacote de revisão —
  mais as global constraints que vinculam a task.
- O bloco de global constraints que você entrega ao reviewer é a lente de
  atenção dele. Copie os requisitos vinculantes na verbatim da seção
  Global Constraints do plano ou da spec: valores exatos, formatos exatos
  e as relações declaradas entre componentes ("mesmo layout de X",
  "bate com Y"). O template do reviewer já carrega as regras de processo
  (YAGNI, higiene de testes, método de review) — o bloco de constraints e
  para o que a spec DESTE projeto exige.
- Não acrescente diretivas abertas como "verifique todos os usos" ou
  "rode testes de race se útil" sem um motivo concreto e específico da
  task
- Não peça ao reviewer para re-rodar testes que o implementador já rodou
  no mesmo código — o relatório do implementador carrega a evidência de
  teste
- Não pre-julgue achados para o reviewer — nunca instrua um reviewer a
  ignorar ou não sinalizar um problema específico. Se você acredita que um
  achado seria um falso positivo, deixe o reviewer levantar a questão e
  adjudique-a no loop de review. Se o prompt que você está escrevendo
  contêm "não sinalize", "não trate X como defeito", "no máximo Minor" ou
  "o plano escolheu" — pare: você está pre-julgando, em geral para se
  poupar de um loop de review.
Se o reviewer reportar itens "[Atenção] Cannot verify from diff", leia
[references/cannot-verify.md](references/cannot-verify.md) antes de marcar
a task como concluída.

Template: [task-reviewer-prompt.md](task-reviewer-prompt.md)

### 4. O fix loop

O loop dispara quando o review reporta spec [FALHA], qualquer achado
Critical ou Important, ou um item [Atenção] que você confirmou como uma
lacuna real.

Quando dispara, leia [references/fix-loop.md](references/fix-loop.md) e
siga-o. Leia de novo antes de cada rodada, mesmo que já tenha lido nesta
sessão: ele guarda o limite de rodadas, o breaker e a linha de ledger que
cada rodada escreve, e a sua memória dele não sobrevive a uma compactação.

### 5. Conclua a task

Quando o review volta limpo — ou todo achado aberto fica estacionado com
uma ruling no limite — acrescente a linha de conclusão ao ledger na mesma
mensagem das suas outras anotacoes:

- `Task <N>: complete (commits <base7>..<head7>, review clean)`
- `Task <N>: complete (commits <base7>..<head7>, <K> parked)` depois de
  um breaker disparado

Depois marque a task como concluída na lista de tarefas do Qoder e siga
para a próxima. Nunca va para a próxima task enquanto o review tiver
problemas Critical/Important abertos que não foram nem corrigidos nem
estacionados com ruling no limite.

## 5. Revisão final

Quando todas as tasks estiverem completas, leia
[references/final-review.md](references/final-review.md) e siga-o. Ele
cobre a revisão do branch inteiro, sua única onda de correção e como
encerrar.

## 6. Raciocinios comuns

| Desculpa | Realidade |
|--------|---------|
| "Quase conforme a spec" | O reviewer achou lacunas de spec = não terminou. Corrija ou atinja o limite e adjudique — essas são as únicas saídas. |
| "Eu mesmo conserto, despachar e burocracia" | Correções do controlador poluem o seu contexto e pulam o review. Retome o implementador. |
| "Mais uma rodada e converge" | Passado o limite, as rodadas não convergem — a falha e estrutural. Adjudique e roteie. |
| "O reviewer vai achar alguma coisa nova de qualquer jeito" | Re-reviews com escopo verificam correções; não passeiam. Achados novos em código não tocado vão para o ledger, não para o loop. |
| "Este achado está obviamente errado, eu vou descartar" | Você adjudica apenas no limite, e toda ruling é uma entrada de ledger. Descartes silenciosos são proibidos. |
| "A correção era pequena, pula a re-review" | Correção sem review é assim que regressões entram. Cada rodada termina com uma re-review com escopo. |
| "Reviews atrasam o loop" | O loop sem reviews é apenas churn não verificado. Reviews são os freios e a direção do loop. |
| "A contabilidade no ledger e burocracia" | O ledger é o que sobrevive à compactação. Controladores sem ele re-despacharam sequências inteiras de tasks concluídas. |
| "O implementador gerou o próprio reviewer — garantia extra de graça" | É uma vaga duplicada revisando o mesmo diff; o review de task é o portão. Um reviewer gerado por um worker é um defeito a sinalizar, não rigor. |


