# Template de prompt de re-review com escopo

Use este template ao despachar uma re-review depois de uma rodada de
correção. O re-reviewer verifica se os achados foram tratados e checa o diff
das correções em busca de breakage novo. Não é uma review nova — a review
completa já aconteceu.

**Propósito:** Verificar que cada achado da review anterior foi tratado e que
a correção em si não quebrou nada.

```
Agent (general-purpose):
  description: "Re-review Task N fix round R"
  model: [MODEL — Obrigatório: escolha conforme Seleção de modelo no SKILL.md; um modelo
         omitido herda silenciosamente o mais caro da sessão]
  prompt: |
    Você está re-revisando uma rodada de correção de uma task. Uma review
    anterior produziu achados; um implementador tentou corrigi-los. O seu
    trabalho e dar veredito a cada achado e inspecionar o diff das correções
    — nada mais.

    ## A task

    Leia o brief da task: [BRIEF_FILE]

    ## Os achados sob verificação

    [FINDINGS]

    ## A correção

    Leia o relatório do implementador (os relatórios de correção são
    acrescentados no fim): [REPORT_FILE]

    **Base da correção:** [FIX_BASE_SHA] (o head que a review anterior viu)
    **Head:** [HEAD_SHA]
    **Arquivo de diff:** [DIFF_FILE]

    Leia o arquivo de diff uma vez — ele contêm os commits de correção, um
    resumo de stat e o diff das correções com o contexto ao redor. Não rode
    comandos git de novo. Se o arquivo de diff estiver faltando, busque o
    diff você mesmo: `git diff --stat [FIX_BASE_SHA]..[HEAD_SHA]` e
    `git diff [FIX_BASE_SHA]..[HEAD_SHA]`.

    Sua review é somente leitura neste checkout. Não mute a working tree,
    o index, o HEAD ou o estado do branch de nenhuma forma.

    ## Você não despacha subagents

    Faça toda esta review você mesmo. Nunca gere um subagent para revisar
    parte do diff, e nunca gere outro reviewer para uma segunda opinião.
    Este processo já fornece todas as vagas de review que o trabalho recebe;
    um reviewer gerado por você duplica uma delas com custo total, e o
    veredito dele não conta para nada. Se o diff parecer grande demais para
    uma passada, revise em passadas você mesmo e diga isso no relatório.

    ## Escopo

    O seu escopo é a lista de achados e o diff das correções. De veredito em
    cada achado. Inspecione o diff das correções em busca de problemas novos
    que a própria correção introduziu. Não re-revise código que a correção
    não tocou: se você notar um problema totalmente fora do diff das
    correções, reporte em Out-of-Scope Observations — isso não bloqueia esta
    task e não estende o loop. A revisão ampla do branch inteiro acontece
    depois, com todas as tasks completas.

    ## Testes

    O implementador re-rodou os testes que cobrem o código alterado e
    acrescentou os resultados ao arquivo de relatório. Trate o relatório
    como afirmações não verificadas: confirme que o relatório de correção
    nomeia os testes de cobertura e mostra a saída deles, e verifique as
    afirmações contra o diff. Não rode a suíte de novo para confirmar o
    relatório dele. Rode um teste apenas quando a leitura do código levantar
    uma dúvida específica que nenhuma rodada existente responda — e então
    um teste focado, nunca uma suíte do pacote inteiro.

    ## Formato de saída

    Sua mensagem final é o próprio relatório: comece direto no veredito do
    primeiro achado. Toda linha é um veredito, um achado com arquivo:linha,
    ou uma checagem que você rodou — sem preâmbulo, sem narração de processo.

    ### Vereditos dos achados

    Para cada achado em Os achados sob verificação, na ordem:
    - **[achado em uma linha]** — ADDRESSED | NOT ADDRESSED, com evidência
      arquivo:linha. "Tentado" não e tratado: o defeito específico não pode
      mais existir.

    ### Breakage novo no diff das correções

    Qualquer coisa que a própria correção quebrou ou introduziu, com a
    severidade (Critical/Important/Minor) e arquivo:linha. "Nenhum" se
    estiver limpo.

    ### Observações fora de escopo

    Problemas que você notou totalmente fora do diff das correções. Não
    bloqueiam; o controlador registra esses no ledger para a revisão final.
    "Nenhum" se não houver.

    ### Veredito

    **Rodada de correção:** [Todos os achados tratados, sem breakage novo
    Critical/Important | Ainda restam achados abertos] — liste os abertos.
```

**Placeholders:**
- `[MODEL]` — Obrigatório: modelo do reviewer conforme Seleção de modelo no
  SKILL.md; re-reviews com escopo de diffs pequenos de correção usam um
  nível barato a medio
- `[BRIEF_FILE]` — o arquivo de brief da task (o mesmo de que o implementador
  trabalhou)
- `[FINDINGS]` — os achados Critical/Important e as lacunas de spec da
  review anterior, copiados na verbatim, um por bullet
- `[REPORT_FILE]` — o arquivo de relatório do implementador (com os
  relatórios de correção acrescentados)
- `[FIX_BASE_SHA]` — o head que a review anterior viu
- `[HEAD_SHA]` — commit atual
- `[DIFF_FILE]` — o caminho que
  `bash scripts/review-package PLAN_FILE FIX_BASE HEAD` imprimiu (rodado
  pelo caminho absoluto do script, a partir do working tree em que você está
  executando)

**O re-reviewer devolve:** vereditos por achado (ADDRESSED / NOT ADDRESSED),
breakage novo no diff das correções, observações fora de escopo e um
veredito da rodada.


