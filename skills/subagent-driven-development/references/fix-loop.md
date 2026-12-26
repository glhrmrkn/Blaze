# The Fix Loop

Parte da skill `blaze:subagent-driven-development`. O review de task reportou spec
[FALHA], um achado Critical ou Important, ou um item [Atenção] que você
confirmou como uma lacuna real.

Antes de o loop começar, duas rotas são dele imediatamente:

- Registre os achados Minor no ledger de progresso conforme avança
  (`Task <N>: minor (deferred): <one-liner>`), e aponte a revisão final do
  branch inteiro para essa lista, para que ela faça o triage de quais
  precisam ser corrigidos antes do merge. Um roll-up que ninguém le e um
  descarte silencioso. Achados Minor nunca entram no loop.
- Um achado rotulado plan-mandated — ou qualquer achado que conflite com o
  que o texto do plano exige — e seu para ser ruled: pese o achado contra o
  texto do plano, decida com a spec como autoridade vinculante, e registre
  a ruling antes de agir sobre ela. Não descarte o achado porque o plano o
  exige, e não despache uma correção que contradiga o plano sem uma ruling
  registrada.
Todo o resto entra no loop. Uma rodada de correção é um despacho de
correção mais uma re-review com escopo. No máximo cinco rodadas por task:

**Rodadas 1-3 — retome o implementador original.** Mande a ele os achados
abertos na verbatim. O contexto dele está intacto: ele conhece a task, o
código e as próprias escolhas. Se o seu harness não conseguir mandar outra
mensagem para um subagent vivo, despache um implementador novo carregando o
caminho do brief, o caminho do arquivo de relatório e os achados — o
arquivo de relatório e a memória persistente de qualquer jeito.

**Rodadas 4-5 — despache um implementador novo em um modelo mais capaz**
(por Seleção de modelo no SKILL.md), com o caminho do brief, o caminho do
arquivo de relatório, os achados abertos, e este enquadramento: "um
implementador anterior tentou esta task [N] vezes; ela e sua agora. Leia o
arquivo de relatório para saber o que já foi tentado". Um loop que
sobrevive a três retomadas normalmente significa que o implementador não
consegue ver o próprio problema — olhos frescos e um salto de capacidade
em um movimento só.

**Em toda rodada, de qualquer jeito:** o implementador corrige, re-roda os
testes que cobrem o código alterado, acrescenta o relatório de correção ao
mesmo arquivo de relatório e devolve o contrato curto. Antes de
re-despachar o reviewer, confirme que o relatório de correção contêm os
testes de cobertura, o comando rodado e a saída; despache a re-review
somente quando os três estiverem presentes. Nomeie os arquivos de teste de
cobertura na mensagem de correção — um ajuste de uma linha não precisa da
suíte inteira.

**A re-review tem escopo.** Rode
`bash scripts/review-package PLAN_FILE FIX_BASE HEAD` pelo caminho absoluto
do script, a partir do working tree em que você está executando, onde
FIX_BASE e o head que a review anterior viu, e despache
[re-review-prompt.md](../re-review-prompt.md) com a lista de achados, o
brief, o arquivo de relatório e o caminho do diff impresso. O re-reviewer da
veredito a cada achado como ADDRESSED ou NOT ADDRESSED e sinaliza breakage
novo apenas no diff das correções. Breakage Critical/Important novo no
diff das correções entra na lista de achados abertos. Observações fora de
escopo vão para o ledger como minors adiados — elas nunca estendem o loop.

**Depois de cada rodada,** acrescente ao ledger:
`Task <N>: fix round <R>/5 (<X> addressed, <Y> open — <finding one-liners>; commits <a7>..<b7>)`

Nunca corrija achados você mesmo na sessão do controlador — o seu contexto
fica limpo para a coordenação, e correções do controlador pulam o review.

**O breaker.** Quando a re-review da rodada 5 ainda deixa achados abertos,
pare de despachar. Adjudique cada achado aberto você mesmo — você tem o
plano e o contexto entre tasks que o reviewer não tem:

- **O reviewer está errado, ou o ponto e contestavel:** estacione —
  `Task <N>: parked — <achado> — Ruling: <por que o código se mantém>`. A
  revisão final vê os dois lados.
- **Real, mas nada a jusante se apoia nele:** estacione do mesmo jeito, com
  uma ruling que diz que e real e foi adiado.
- **Real e load-bearing** — uma task posterior se apoia nele, ou ele revela
  um defeito do plano: rule sobre a menor mudança que destrava o trabalho
  dependente, registre como
  `Task <N>: Ruling: <achado> — <o que você decidiu e por que>`, e carregue
  isso para o despacho da próxima task. Estacionar uma falha estrutural em
  silêncio deixa toda task dependente se construir em cima dela. So pare
  quando o defeito deixar todo caminho a frente como um palpite.

Adjudique apenas no limite. Adjudicar antes para encerrar um loop e
pre-julgar com outro nome. Toda adjudicação é uma entrada de ledger — um
descarte silencioso e proibido.


