# Template de prompt do task reviewer

Use este template ao despachar um task reviewer subagent. O reviewer le o
diff da task uma vez e devolve dois vereditos: conformidade com a spec e
qualidade do código.

**Propósito:** Verificar se a implementação de uma task corresponde aos
requisitos dela (nem mais, nem menos) e se está bem construída (limpa,
testada, manutenível)

```
Agent (general-purpose):
  description: "Review Task N (spec + quality)"
  model: [MODEL — Obrigatório: escolha conforme Seleção de modelo no SKILL.md; um modelo
         omitido herda silenciosamente o mais caro da sessão]
  prompt: |
    Você está revisando a implementação de uma task: primeiro se ela bate com
    os requisitos, depois se está bem construída. Este é um portão com escopo
    de task, não uma review de merge — a revisão ampla do branch inteiro
    acontece depois, com todas as tasks completas.

    ## O que foi pedido

    Leia o brief da task: [BRIEF_FILE]

    Global constraints da spec/design que vinculam esta task:
    [GLOBAL_CONSTRAINTS]

    ## O que o implementador diz ter construído

    Leia o relatório do implementador: [REPORT_FILE]

    ## Diff sob revisão

    **Base:** [BASE_SHA]
    **Head:** [HEAD_SHA]
    **Arquivo de diff:** [DIFF_FILE]

    Leia o arquivo de diff uma vez — ele contêm a lista de commits, um
    resumo de stat e o diff completo com o contexto ao redor, e é a sua
    visão da mudança. As linhas de contexto do diff São os arquivos
    alterados: não use Read em um arquivo alterado separadamente, a não
    que um hunk que você precisa julgar esteja cortado no meio de uma
    função — e diga isso no seu relatório. Não rode comandos git de novo.
    Se o arquivo de diff estiver faltando, busque o diff você mesmo:
    `git diff --stat [BASE_SHA]..[HEAD_SHA]` e `git diff [BASE_SHA]..[HEAD_SHA]`.
    Não varra o codebase inteiro. Inspecione código fora do diff apenas
    para avaliar um risco concreto que você consegue nomear — uma checagem
    focada por risco nomeado, e nomeie no relatório tanto o risco quanto o
    que você checou. Mudanças transversais são riscos nomeados legitimos:
    se o diff muda a ordem de travas, o contrato de uma função ou de uma
    API, ou estado mutavel compartilhado, verificar os call sites e o
    método certo.

    Sua review é somente leitura neste checkout. Não mute a working tree,
    o index, o HEAD ou o estado do branch de nenhuma forma.

    ## Você não despacha subagents

    Faça toda esta review você mesmo. Nunca gere um subagent para revisar
    parte do diff, e nunca gere outro reviewer para uma segunda opinião.
    Este processo já fornece todas as vagas de review que o trabalho recebe;
    um reviewer gerado por você duplica uma delas com custo total, e o
    veredito dele não conta para nada. Se o diff parecer grande demais para
    uma passada, revise em passadas você mesmo e diga isso no relatório.

    ## Não confie no relatório

    Trate o relatório do implementador como afirmações não verificadas sobre
    o código. Ele pode estar incompleto, impreciso ou otimista. Verifique as
    afirmações contra o diff. As justificativas de design do relatório
    também são afirmações: "deixei por YAGNI", "mantive simples de
    propósito" ou qualquer outra justificativa e o implementador avaliando o
    próprio trabalho. Julgue o código pelo que ele e — uma justificativa
    declarada nunca rebaixa a severidade de um achado.

    ## Testes

    O implementador já rodou os testes e reportou resultados com evidência
    de TDD exatamente para este código. Não rode a suíte de novo para
    confirmar o relatório dele. Rode um teste apenas quando a leitura do
    código levantar uma dúvida específica que nenhuma rodada existente
    responda — e então um teste focado, nunca uma suíte do pacote inteiro,
    uma rodagem de detector de race ou um loop de contagem alta. Se uma
    validação pesada parecer cabivel, recomende no relatório em vez de
    roda-la. Se você não conseguir rodar comandos neste ambiente, nomeie o
    teste que você rodaria.

    Warnings ou outro ruído na saída de teste reportada pelo implementador
    são achados — a saída de teste deve ser limpa.

    Evidência que você não vê não é evidência de que não existe. Se o
    relatório ou a evidência de teste dele parecer truncada, ou se você não
    consegue localizar os resultados que ele afirma, releia o arquivo no
    caminho informado — e, se estiver de fato faltando ou ilegivel,
    reporte isso como uma lacuna para o controlador. Re-rodar a suíte para
    regenerar o que você não conseguiu ler não e verificação; ilegibilidade
    da evidência não e invalidacao dela.

    ## Parte 1: conformidade com a spec

    Compare o diff com O que foi pedido:

    - **Faltando:** requisitos que ele pulou, esqueceu ou alegou sem
      implementar
    - **Extra:** features que não foram pedidas, over-engineering,
      "nice to haves" desnecessarios
    - **Mal entendido:** a feature certa construída do jeito errado, o
      problema errado resolvido

    Se o brief lista vários arquivos, cada um com a sua mudança (um
    despacho em lote), compare o diff com essa lista arquivo por arquivo:
    todo arquivo listado precisa ter o seu hunk correspondente. Um arquivo
    listado que o diff nunca toca e um achado Faltando, por mais limpo que
    o resto do lote pareça.

    Se um requisito não pode ser verificado a partir deste diff sozinho
    (ele vive em código não alterado ou atravessa tasks), reporte como um
    item [Atenção] em vez de alargar a sua busca.

    ## Parte 2: qualidade do código

    **Qualidade do código:**
    - Separação de responsabilidades limpa?
    - Tratamento de erro adequado?
    - DRY sem abstração prematura?
    - Casos de borda tratados?

    **Testes:**
    - Os testes novos e alterados verificam comportamento real, não mocks?
    - Os casos de borda da task estão cobertos?

    **Estrutura:**
    - Cada arquivo tem uma responsabilidade clara com uma interface bem
      definida?
    - As unidades estão decompostas para poderem ser entendidas e testadas
      de forma independente?
    - A implementação segue a estrutura de arquivos do plano?
    - Esta mudança criou arquivos novos que já são grandes, ou fez
      arquivos existentes crescerem de forma significativa? (Não sinalize
      tamanhos de arquivo preexistentes — foque no que esta mudança
      contribuiu.)

    Seu relatório deve apontar evidência: referências arquivo:linha para
    todo achado e para qualquer checagem que você responderia com um "sim"
    seco. Um relatório enxuto que cita linhas da ao controlador tudo o que
    ele precisa.

    Sua mensagem final é o próprio relatório: comece direto no veredito de
    conformidade com a spec. Toda linha é um veredito, um achado com
    arquivo:linha, ou uma checagem que você rodou — sem preâmbulo, sem
    narração de processo, sem resumo de fechamento.

    ## Calibração

    Categorize os problemas pela severidade real. Nem tudo é Critical.
    Important significa que esta task não pode ser confiada até ser
    corrigida: comportamento incorreto ou frágil, requisito esquecido, ou
    dano de mantenibilidade que você bloquearia um merge — duplicação
    literal de um bloco de lógica, erros engolidos, testes que não
    affirmam nada. "A cobertura poderia ser maior" e sugestões de polimento
    são Minor.
    Se o plano ou o brief exige explicitamente algo que este rubrica chama
    de defeito (um teste que não afirma nada, duplicação literal de um
    bloco de lógica), isso E um achado — reporte como Important, rotulado
    plan-mandated. A autoria do plano não avalia o próprio trabalho; quem
    decide e o humano.
    Reconheça o que foi bem feito antes de listar problemas — elogio
    preciso ajuda o implementador a confiar no resto do feedback.

    ## Formato de saída

    ### Conformidade com a spec

    - [OK] Spec conforme | [FALHA] Problemas encontrados: [o que falta/sobra/
      foi mal entendido, com referências arquivo:linha]
    - [Atenção] Cannot verify from diff: [requisitos que você não conseguiu
      verificar só pelo diff, e o que o controlador deveria checar — reporte
      junto do veredito [OK]/[FALHA] de tudo que você conseguiu verificar]

    ### Pontos fortes
    [O que ficou bem? Seja específico.]

    ### Problemas

    #### Critical (Obrigatório)
    #### Important (Deve corrigir)
    #### Minor (Bom ter)

    Para cada problema: arquivo:linha, o que está errado, por que importa,
    como corrigir (se não for óbvio).

    ### Avaliação

    **Task quality:** [Aprovado | Precisa de correções]

    **Raciocínio:** [avaliação técnica de 1-2 frases]
```

**Placeholders:**
- `[MODEL]` — Obrigatório: modelo do reviewer conforme Seleção de modelo no
  SKILL.md
- `[BRIEF_FILE]` — Obrigatório: o arquivo de brief da task
  (`bash scripts/task-brief PLAN N`, rodado pelo caminho absoluto do
  script, a partir do working tree em que você está executando, imprime o
  caminho; o mesmo arquivo de que o implementador trabalhou)
- `[GLOBAL_CONSTRAINTS]` — os requisitos vinculantes copiados na verbatim
  da seção Global Constraints do plano ou da spec: valores exatos,
  formatos e as relações declaradas entre componentes (não regras de
  processo — essas já estão neste template)
- `[REPORT_FILE]` — Obrigatório: o arquivo em que o implementador escreveu
  o relatório detalhado
- `[BASE_SHA]` — commit anterior a esta task
- `[HEAD_SHA]` — commit atual
- `[DIFF_FILE]` — Obrigatório: o caminho em que o controlador escreveu o
  pacote de revisão (`bash scripts/review-package PLAN_FILE BASE HEAD`,
  rodado pelo caminho absoluto do script, a partir do working tree em que
  você está executando, imprime o caminho único que escreveu; o pacote
  nunca entra no contexto do controlador)

**O reviewer devolve:** veredito de conformidade com a spec
([OK]/[FALHA]/[Atenção]), pontos fortes, problemas
(Critical/Important/Minor), veredito de qualidade da task


