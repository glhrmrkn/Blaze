---
name: writing-plans
description: Use quando você já tem uma spec ou requisitos para uma tarefa de vários passos, antes de tocar em código, para escrever o plano de implementação (writing plans, implementation plan, task breakdown, spec to plan, plano de implementação, TDD).
---

# Escrevendo planos

## Visão geral

Escreva planos de implementação para um engenheiro que nunca viu este codebase nem esta spec. Assuma que ele escreve código idiomático na linguagem do projeto assim que souber a interface exata e o teste exato, e que vai fazer uma escolha razoável sempre que o plano deixar alguma coisa em aberto. O que ele não pode saber é o que você decidiu: quais arquivos, quais nomes e assinaturas, quais valores da spec, quais testes provam cada tarefa. Documente isso. Entregue o plano inteiro como tarefas em pequenos pedaços. DRY. YAGNI. TDD. Commits frequentes.

**Anuncie no início:** "Estou usando a skill blaze:writing-plans do Blaze para criar o plano de implementação."

**Contexto:** se estiver trabalhando em um worktree isolado, ele deve ter sido criado pela skill `blaze:using-git-worktrees` na hora da execução.

**Salve os planos em:** `docs/blaze/plans/YYYY-MM-DD-<feature-name>.md`
- (as preferências do usuário sobre o local do plano sobrepõem esse padrão)

## Checagem de escopo

Se a spec cobrir múltiplos subsistemas independentes, ela deveria ter sido quebrada em specs de subprojeto durante o brainstorm. Se não foi, sugira quebrar em planos separados — um por subsistema. Cada plano deve produzir software funcionando e testeável por conta própria.

## Estrutura de arquivos

Antes de definir as tarefas, mapeie quais arquivos serão criados ou modificados e do que cada um é responsável. É aqui que as decisões de decomposição ficam travadas.

- Desenhe unidades com fronteiras claras e interfaces bem definidas. Cada arquivo deve ter uma responsabilidade clara.
- Você raciocina melhor sobre código que cabe no seu contexto de uma vez, e suas edições são mais confiáveis quando os arquivos são focados. Prefira arquivos menores e focados a arquivos grandes que fazem demais.
- Arquivos que mudam juntos devem morar juntos. Separe por responsabilidade, não por camada técnica.
- Em codebases existentes, siga os padrões já estabelecidos. Se o codebase usa arquivos grandes, não reestruture por conta própria — mas, se um arquivo que você está modificando cresceu demais para ser gerenciado, incluir uma divisão no plano é razoável.

Essa estrutura alimenta a decomposição em tarefas. Cada tarefa deve produzir mudanças autossuficientes que fazem sentido de forma independente.

## Dimensionamento das tarefas

Uma tarefa é a menor unidade que carrega o próprio ciclo de teste e que vale a pena passar pelo gate de um revisor novo. Ao desenhar os limites das tarefas: dobre setup, configuração, scaffolding e passos de documentação dentro da tarefa cujo entregável precisa deles; divida apenas onde um revisor poderia rejeitar uma tarefa de forma significativa enquanto aprova a vizinha. Cada tarefa termina com um entregável testeável por conta própria.

## Granularidade dos passos

**Cada passo é uma ação com resultado verificável:**
- "Escreva o teste que falha" - passo
- "Rode para garantir que ele falha" - passo
- "Implemente o código mínimo para o teste passar" - passo
- "Rode os testes e garanta que eles passam" - passo
- "Commit" - passo

## Cabeçalho do documento de plano

**Todo plano DEVE começar com este cabeçalho:**

```markdown
# [Nome da Feature] — Plano de Implementação

> **Para workers agentic:** SUB-SKILL OBRIGATÓRIA: use `blaze:subagent-driven-development` ou `blaze:executing-plans` para implementar este plano tarefa por tarefa. Os passos usam a sintaxe de checkbox (`- [ ]`) para acompanhamento.

**Objetivo:** [Uma frase descrevendo o que isso constrói]

**Arquitetura:** [2-3 frases sobre a abordagem]

**Tech Stack:** [Tecnologias/bibliotecas-chave]

**Spec:** [caminho para a spec/documento de design que este plano implementa — o
plano se apoia na spec, então a spec viaja junto; quem executa lê os dois]

## Restrições Globais

[Os requisitos de projeto da spec — versões mínimas, limites de dependências,
regras de nomenclatura e de copy, requisitos de plataforma — uma linha cada,
com os valores exatos copiados da spec. Os requisitos de cada tarefa incluem
implicitamente esta seção.]

## Foco de Review

[As cinco classes de entrada ou modos de falha que a spec implica, mas que
nenhum test de tarefa exercita, e que têm mais chance de morder quem usa este
software — uma linha cada, nomeando a entrada ou condição é o comportamento que
uma pessoa razoável esperaria, a mais provável primeiro. A spec é um documento
de visão: ela diz o que o software tem que fazer, não tudo com que ele vai
encontrar, e o silêncio dela sobre uma entrada não é permissão para essa
entrada quebrar o programa. Escreva a lista aqui, uma única vez, com a spec na
frente. Depois, para cada linha, acrescente o test que a fixa à tarefa que
possui o código, no estilo de passos daquela tarefa.]

---
```

## Estrutura da tarefa

````markdown
### Tarefa N: [Nome do Componente]

**Arquivos:**
- Criar: `exact/path/to/file.py`
- Modificar: `exact/path/to/existing.py`
- Test: `tests/exact/path/to/test.py`

**Interfaces:**
- Consome: [o que esta tarefa usa das tarefas anteriores — assinaturas exatas]
- Produz: [no que as tarefas posteriores confiam — nomes exatos de função,
  parâmetros e tipos de retorno. Quem implementa uma tarefa vê apenas a própria
  tarefa; este bloco é como ele descobre os nomes e os tipos que as tarefas
  vizinhas usam.]

- [ ] **Passo 1: Escreva o test que falha**

```python
def test_specific_behavior():
    result = function(input)
    assert result == expected
```

- [ ] **Passo 2: Rode o test para verificar que ele falha**

Rode: `pytest tests/path/test.py::test_name -v`
Esperado: FAIL com "function not defined"

- [ ] **Passo 3: Implemente `function(input: InputType) -> ResultType` em `exact/path/to/file.py`**

Uma linha sobre a abordagem quando a assinatura e o test deixarem uma escolha
(qual chamada de biblioteca, qual estrutura de dados); um bloco de código só
para um algoritmo que eles não determinam.

- [ ] **Passo 4: Rode o test para verificar que ele passa**

Rode: `pytest tests/path/test.py::test_name -v`
Esperado: PASS

- [ ] **Passo 5: Commit**

```bash
git add testes/path/teste.py src/path/file.py
git commit -m "add specific feature"
```
````

## O que um passo contém

Um passo está pronto quando quem o implementa consegue escrever exatamente uma coisa razoável a partir dele. Esse é o requisito inteiro: inequívoco, não completo. Cada tipo de passo carrega o que o torna inequívoco e nada mais:

- **Um passo de teste:** o nome do teste e suas asserções, como código, com os valores exatos da spec.
- **Um passo de código:** a assinatura exata (nome, parâmetros, tipo de retorno), o arquivo onde ela vive e os valores específicos que a spec fixa. Quem implementa escreve o corpo. Um corpo aparece só para um algoritmo que a assinatura e os testes não determinam, ou para o copy exato que a spec fixa.
- **Um passo de verificação:** o comando a rodar e a saída que significa que passou.
- **Uma referência a outra tarefa:** o bloco Interfaces daquela tarefa diz o que usar; o plano não repete o código daquela tarefa.

Um plano é o conjunto de decisões que quem o implementa não consegue tomar sozinho. Um plano mais longo do que o código que ele descreve escreveu o código no lugar. Linhas que não decidem nada ("TBD", "trate os casos de borda", "adicione a validação apropriada", "escreva testes para o que está acima", um tipo ou função que nenhuma tarefa define) são o defeito oposto, e a auto-revisão pega os dois.

## Auto-revisão

Depois de escrever o plano completo, olhe a spec com olhos frescos e confire o plano contra ela. Este é um checklist que você roda — não um despacho de subagent.

**1. Cobertura da spec:** passe por cada seção/requisito da spec. Você consegue apontar uma tarefa que o implementa? Liste as lacunas.

**2. Varredura dos passos:** todo passo tem de deixar quem implementa escrever exatamente uma coisa razoável, e nenhum passo pode carregar mais que isso: uma linha que não decide nada é uma lacuna, um corpo de função que a assinatura e os testes já determinam é uma transcrição. Corrija os dois.

**3. Consistência de tipos:** os tipos, as assinaturas de método e os nomes de propriedade que você usou nas tarefas posteriores batem com o que você definiu nas tarefas anteriores? Uma função chamada `clearLayers()` na Tarefa 3 e `clearFullLayers()` na Tarefa 7 é um bug.

**4. Foco de Review:** para cada classe de entrada ou modo de falha que a spec implica, existe uma tarefa cujos testes o exercitam? As cinco não cobertas com mais chance de morder uma pessoa entram na seção Foco de Review, e cada linha de lá ganha o seu teste acrescentado à tarefa dona. Uma seção vazia significa que você checou e não achou nada, não que você pulou a checagem.

**5. Proporção:** compare o tamanho do plano com o da spec. Um plano várias vezes mais longo do que a spec que ele implementa é uma transcrição do programa, não um plano. Se os blocos de código forem a maior parte do documento, troque os corpos por assinaturas, nomes de teste e asserções, e confira que cada passo continua inequívoco.

Se encontrar problemas, corrija na hora. Não precisa re-revisitar — só corrija e siga. Se encontrar um requisito da spec sem tarefa, adicione a tarefa.

## Entrega para execução

Depois de salvar e auto-revisar o plano, disponibilize o link para o seu parceiro humano ler. Se ele já tiver fornecido explicitamente um método de execução, peça que ele revise o plano e confirme que ele captura o que ele quer; espere por essa revisão antes da implementação e então use o método preservado. Caso contrário, peça que ele revise o plano e escolha um método de execução antes da implementação.

**Quando nenhum método de execução já foi fornecido:**

**"Plano pronto e salvo em `docs/blaze/plans/<filename>.md`. Por favor, revise o plano. Qual abordagem de execução você prefere?**

- **Subagent-driven** - um subagent novo implementa cada tarefa e um revisor novo a verifica antes da próxima começar, e então um review do branch inteiro no fim. O mais minucioso; custa um contexto novo por tarefa e por review.
- **Native** - eu implemento cada tarefa eu mesmo nesta sessão, do jeito que este harness roda o trabalho, e então um revisor novo no modelo mais capaz verifica o branch inteiro. O mais barato é o mais rápido; sem review independente até o fim. Funciona bem com um modelo de sessão intermediário, já que o plano carrega o design.

**Para este plano eu recomendo <um dos dois>, porque <uma frase do plano: quanto as tarefas dependem das interfaces umas das outras, quantas são, quanto custaria um erro já em produção>. O plano captura o que você quer, e qual abordagem vamos usar?"**

**Quando um método de execução já foi fornecido:**

**"Plano pronto e salvo em `docs/blaze/plans/<filename>.md`. Por favor, revise o plano. Ele captura o que você quer?"**

**Se Subagent-driven for escolhido:**
- **SUB-SKILL OBRIGATÓRIA:** use `blaze:subagent-driven-development`

**Se Native for escolhido:**
- **SUB-SKILL OBRIGATÓRIA:** use `blaze:executing-plans`


