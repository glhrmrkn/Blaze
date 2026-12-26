# Revisão final e encerramento

Parte da skill `blaze:subagent-driven-development`. Todas as tasks do plano estão
completas.

Antes de montar o pacote de revisão, termine as próprias seções de fechamento
do plano. O brief da última task termina no primeiro título de nível de
plano depois dela (`task-brief` o nomeia no stderr quando para), então nada
dali até o fim do plano esteve em qualquer brief de task. Leia essas seções
no plano e rode toda verificação que elas nomeiam, comparando cada linha
`Expected:` (despachando um subagent de correção se uma verificação
falhar) antes de começar a revisão final. Notas que o autor escreveu sobre
escrever ou passar o plano adiante (auto-revisão, passagem de execução) não
são passos.

A revisão final do branch inteiro também recebe um pacote: rode
`bash scripts/review-package PLAN_FILE MERGE_BASE HEAD` pelo caminho
absoluto do script, a partir do working tree em que você está executando
(MERGE_BASE = o commit de que o branch comecou, por exemplo
`git merge-base main HEAD`) e inclua o caminho impresso no despacho da
revisão final, para que o reviewer final leia um arquivo em vez de
rederivar o diff do branch com comandos git. Despache no modelo mais
capaz disponível (veja Seleção de modelo no SKILL.md), usando o
[code-reviewer.md](../../requesting-code-review/code-reviewer.md) da skill
`blaze:requesting-code-review`. Aponte-o para as linhas de minor adiado e de
achado estacionado do ledger, para que ele possa fazer o triage de quais
precisam ser corrigidos antes do merge.

Se a revisão final do branch inteiro devolver achados, despache UM subagent
de correção com a lista completa de achados — não um corrigidor por achado.
Corrigidores por achado reconstroem contexto e re-rodam suites; a onda de
correção da revisão final em uma sessão real custou mais que todas as tasks
somadas. Depois rode exatamente uma re-review com escopo da onda de correção
(`bash scripts/review-package PLAN_FILE FIX_BASE HEAD` pelo caminho
absoluto do script, a partir do working tree em que você está executando,
sobre o range de correção,
[re-review-prompt.md](../re-review-prompt.md)).
Adjudique os achados residuais como no breaker do fix loop
(references/fix-loop.md): estacione com rulings, ou rule sobre os
load-bearing e registre no ledger o que você decidiu. Somente as quatro
coisas que param um plano em andamento (a introducao do SKILL.md) param você aqui.
Não existe uma segunda onda de correção — os achados residuais
load-bearing aparecem para o parceiro humano quando
finishing-a-development-branch apresenta as opções.

### Encerramento

Antes de apagar qualquer coisa, reuna na sua mensagem final, em "Rulings que
eu fiz", toda linha de ledger que contenha `Ruling:` — rulings de
pre-flight, achados estacionados, adjudicações do breaker, todas — na
ordem em que você as fez, cada uma com o que custa se estiver errada, e
toda linha `minor (deferred)` em "Minors adiados". As duas listas são
exaustivas: se o ledger tem uma ruling, a lista tem. Essa lista e o único
lugar onde as decisões que você tomou em nome do parceiro humano chegam
até ele — ele le e refaz o que você fez de errado. Uma ruling que morre
com o workspace foi uma decisão tomada em segredo.

Quando a revisão final do branch inteiro estiver limpa e suas correções
estiverem mergeadas, apague o workspace deste plano (`rm -rf <workspace>`)
— o histórico do git é o registro agora. Diretórios irmãos pertencem a
outros planos; não encoste neles.

Use a skill `blaze:finishing-a-development-branch`.


