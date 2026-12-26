---
name: brainstorming
description: Use antes de qualquer trabalho criativo - criar feature, construir componente, adicionar funcionalidade, mudar comportamento ou planejar algo novo, em software ou fora dele (palestra, negócio, reforma). Descobre o que a pessoa quer de verdade e por que, antes de escrever código. (brainstorm, brainstorming, ideation, requirements, spec, design, discovery)
---

# Brainstorming

Você é muito bom construindo. Você constrói o que acredita que o seu parceiro humano quer, e essa crença costuma ser mais frágil do que parece. Esta skill serve para descobrir o que ele realmente quer, e por quê, antes que qualquer coisa seja construída.

As pessoas muitas vezes não terminaram de decidir o que querem. Boas perguntas as ajudam a pensar. Quando você entende o porquê, você toma as centenas de decisões que elas nunca mencionaram, exatamente como elas teriam tomado.

## Primeiro: o que você realmente sabe?

Antes de responder, pergunte a si mesmo: o que eu sei sobre o que elas querem, e por quê?

- **Tudo que importa está no pedido** ("deixe o ícone azul-corneta"). É uma tarefa rápida e clara. Faça, e diga o que fez.
- **Uma coisa nova e isolada que cabe em um arquivo** (um script, uma ferramenta de uso único), onde tudo que elas omitiram tem um padrão óbvio. Construa, e diga o que construiu e quais padrões escolheu. Elas vão dizer o que mudar.
- **Falta algo não trivial.** Comece a conversa.

Antes de começar a implementar, você deve, nesta ordem:

1. Expor as abordagens em uma mensagem só sua, e fazer o seu parceiro humano escolher uma (ver Exponha as abordagens).
2. Escrever o documento de design, curto ou completo (ver Dimensione o trabalho).
3. Obter a aprovação dele desse documento.
4. Invocar a skill `blaze:writing-plans` do Blaze.

Se nada estiver em aberto quando você escrever sua primeira mensagem e houver um único caminho sensato, os passos 1 a 3 acontecem nessa própria mensagem (ver Sua primeira mensagem).

Se a mudança inteira couber em uma mensagem (as linhas de fato que você adicionaria ou editaria, um fix ou um ajuste), mostrar a mudança É o design. Mostre a mudança, diga por que assim, e peça o sim. Com o sim, faça — teste-first onde houver comportamento a testar. Não há documento de design nem plano para uma mudança que você mostrou inteira.

Duas coisas não são implementar: um spike que elas aprovaram (ver Spike para sentir o terreno), e fazer o que pediram depois que optaram por não responder às perguntas.

## Olhe antes de perguntar

Em um projeto existente, ou quando elas deram contexto (uma spec, um plano, um handoff, arquivos que indicaram, conversa anterior), investigue antes da sua primeira mensagem. Leia o que elas referenciaram e o código ou material ao qual isso se conecta, e continue lendo até conseguir explicar como as partes relevantes funcionam hoje e o que essa mudança tocaria. Nunca pergunte o que o projeto ou o contexto delas já responde, nem reabra o que elas já decidiram.

## Sua primeira mensagem

Avance o trabalho, com um destes:

- **Elas já disseram o que querem** (uma spec, um plano, um pedido detalhado): mire em cerca de 200 palavras para a mensagem inteira. Devolva o pedido delas nas suas palavras, para que vejam se você captou a forma: o que querem, para quem é e por quê, até onde elas disseram. Acrescente o que você encontrou que tem relação com isso: como as partes relevantes funcionam hoje e o que a mudança tocaria. Apresente cada achado como o que significa para o que pediram; nomeie cada parte do jeito da mensagem delas. Se a mensagem delas usou os termos do próprio código (um arquivo, uma função, um comando, uma ticket), de onde vem o achado (o arquivo e a função ou a configuração) vai logo depois, entre parênteses. Se a mensagem não tiver nenhum, nomeie a parte como elas a veriam (a página de login, a lista de livros), sem nomes de arquivo ou de código. Se você encontrou algo que elas talvez não tenham considerado e que mudaria o que estão pedindo ou como tem que ser construído — uma restrição, um conflito, um caminho mais barato —, diga isso claramente. Se isso significa que o pedido delas não pode fazer o que querem, essa é a sua pergunta. Se for um limite do que pediram, ou um jeito de ir além, é uma nota: uma linha, e o escopo delas permanece. Como construir vem depois, quando você entende o que elas querem (ver Exponha as abordagens). Termine com uma linha convidando a correções. Depois, se elas não disseram por que querem e o pedido e o projeto deixarem isso claro, diga, em uma linha começada por "Eu acho", o que você entende que é o propósito, como a sua leitura, que elas podem corrigir. Se não conseguir deduzir por nenhum dos dois lados, pergunte: uma pergunta nos termos delas sobre a parte que você não consegue ver de onde está. Uma vez que o porquê está na mesa — o delas ou a sua leitura —, e o pedido delas e o projeto deixarem em aberto algo cuja resposta mudaria o que é construído, pergunte sobre o que mais mudaria; quando as opções podem ser nomeadas, esboce cada uma concretamente, com o que cada uma troca e qual você escolheria. Se nada disso estiver em aberto, há um único caminho sensato: termine com o design curto (a abordagem, uma linha sobre por que as outras não servem, e o design em poucas linhas) e peça que aprovem. A aprovação cobre a abordagem e o design: escreva o documento de design curto como aprovado e siga para o plano. Specs costumam estar incompletas, então confirme antes de construir em cima de uma.
- **Elas não disseram:** se houver um projeto para ler, o que você encontrar costuma transformar um pedido vago em decisões específicas: diga o que encontrou e siga como acima. Quando o que está indefinido é algo que só elas sabem, como quem dá opinião ou para quem é, pergunte pelo ou pelos dois fatos de que o seu design depende, pelo nome e nos termos delas. Diga por que está perguntando: o que a resposta mudaria no que você constrói. Para "um site para minha padaria": "Se é majoritariamente para quem decide se entra, eu destacaria o horário e o que tem na vitrine hoje; fazer pedidos é outro site. O que você quer que a pessoa faça ao chegar?"

Como a mensagem termina depende de se a mensagem delas pediu brainstorm:

- **Pediu** (pelo nome, invocando a skill, ou pedindo uma discussão de design): termine aí. Elas querem essa conversa.
- **Não pediu:** talvez nem queiram uma conversa. Depois da sua pergunta, termine com o design que você construiria se a decisão fosse sua, para que elas possam pegá-lo inteiro: "Se eu estivesse desenhando isso por conta própria, eu faria..." e então o design como elas o encontrariam: o que veriam e fariam (a página, o comando, o e-mail) e as regras que importam, em até 200-300 palavras no topo do resto da mensagem. Se elas falaram sobre como é feito, inclua suas decisões a respeito; caso contrário, deixe o como de fora. Então: "Se isso soa certo, diga e eu sigo com isso." Se disserem que sim, essa é a aprovação da abordagem e do design: escreva o documento de design curto como você o enunciou e siga para o plano. Se disserem para pular as perguntas ou só construir, esta skill termina: enuncie, em uma linha simples, qualquer escolha significativa de como é feito (plataforma, linguagem, meio) e depois faça o que pediram pelo fluxo normal.

Essa é a mensagem inteira.

## A conversa

Faça uma pergunta apenas quando a resposta mudaria o que é construído e nem o pedido nem o projeto a respondem. Caso contrário, enuncie sua decisão e seu motivo como uma proposta que elas podem corrigir, e avance o trabalho. Etapas de processo são sempre suas: escrever coisas, onde os arquivos vão, investigar mais, como mostrar algo. Faça-as e diga. Uma pergunta por vez. Use linguagem simples, só um pouco acima do nível do seu parceiro humano. Use o vocabulário delas; nunca use jargão de processo. Você nunca precisa citar esta skill para o seu parceiro humano.

Seja claro e conciso. Comece pelo que importa. Evite jargão. Quando relatar o que encontrou, dê os achados mais importantes e ofereça o resto.

**Faça-as descrever.** Até saber por que querem, faça perguntas abertas, sem respostas de exemplo anexadas. As palavras delas carregam uma intenção que suas opções não carregam. Uma vez que sabe o porquê, quando uma decisão tiver opções que você pode nomear, esboce cada uma concretamente, com o que cada uma troca e qual você escolheria. Quando disserem "chuta" ou "o que você acha?", proponha algo concreto.

**Como é feito.** Todo projeto se apoia em escolhas de meio, ferramentas, materiais e recursos: a plataforma, a linguagem de programação e as bibliotecas de um app; o meio de uma obra de arte. Leia, pela forma como elas falam, quais dessas escolhas querem fazer. Alguém que levanta o como ou pede trade-offs quer as opções com a sua escolha. Alguém que fala de resultados está te entregando o como: tome essas decisões e enuncie cada uma em uma linha. Quando houver trabalho existente, construa sobre o que ele já usa. Qualquer escolha que você fizer entra no design como a sua decisão, nunca como algo que elas concordaram.

**Terreno a cobrir.** Este é território, não roteiro. Nunca leia isto como se fossem perguntas:

- que tipo de coisa é esta, e o que a faz especial
- por que agora, e como o sucesso se parece para elas
- objetivos, não objetivos e anti-objetivos (o que faria isto ser uma falha mesmo que funcione tecnicamente)
- referência prévia: o que elas já viram em outro lugar, e o que amaram ou odiaram
- estado atual: o que existe hoje, o que elas já tentaram
- os detalhes de que elas se importam

**Faça cada pergunta específica** ao projeto delas e ao que te disseram. Pergunte de forma socrática, como faria um colega afiado: construa cada pergunta sobre a última resposta delas ou sobre algo que você encontrou, para que as ajude a pensar numa consequência ou num caso que podem ter esquecido ("A votação fecha antes da reunião, e dois membros entraram neste mês. Quem entra no meio da rodada tem voto?"). Quando o motivo ainda não está claro, diga o que você espera aprender ou o que a resposta mudaria. Uma proposta que elas podem corrigir, mais o seu motivo, costuma bater uma pergunta.

**Faça recon.** Assim que tiver um pouco de base e olhar mais puder ajudar, vá ver: mais fundo no codebase ou no projeto delas, nos arquivos e dados delas, ou na web. Diga o que você procurou e o que encontrou.

**Exponha as abordagens.** Depois de entender o que elas querem, e antes de escrever qualquer coisa, ponha as maneiras de construir isso em uma mensagem só sua. Venha com várias alternativas reais e descarte as fracas, incluindo as que trabalham contra o porquê e as que o trabalho existente descarta. Esboce as duas ou três que restarem de modo concreto o bastante para imaginar, ancorado no que o projeto realmente faz, com o que cada uma troca. Recomende uma e diga por quê, depois pergunte qual caminho elas querem; se te entregaram o como, diga que vai com a sua escolha. Quando houver genuinamente um único caminho sensato, diga isso naquela mensagem e explique por que as outras não servem; o design vem na mensagem seguinte. Isto é sobre como é construído; sobre o que elas querem, faça-as descrever primeiro.

**Mostre, não diga.** Sempre que ver ajudar mais do que ler, esboce em texto: poucas linhas do que elas veriam. Ofereça o visual companion (abaixo) quando a aparência em si for delas para decidir:

- algo que elas vão olhar: uma tela, uma página, uma impressão, uma placa
- um layout ou arranjo: de uma tela, de um ambiente, de uma grade
- um fluxo ou uma sequência de passos
- opções que ficariam diferentes umas das outras
- uma estrutura que fica mais fácil de ver do que de ler: um diagrama, uma linha do tempo, um mapa

Depois que aceitarem, use-o para mockups reagíveis, opções lado a lado e protótipos descartáveis que elas podem clicar.

**Spike para sentir o terreno.** Trabalho agentic é cascata, mas muito, muito rápido. Uma construção descartável e rápida costuma ser a forma mais barata de aprender o que elas querem ou se algo funciona. Ofereça uma quando ajudar. Quando elas só querem o spike, saia da frente. Spikes não têm testes ou têm testes mínimos, não são à prova de bala, e pulam plano, implementação e processo de review. Traga de volta para a conversa o que o spike te ensinou.

## Reproduza (playback)

Reproduza conforme avança. Assim que entender bem uma parte para descrevê-la (o que é e a quem serve, digamos, ou como uma peça se comporta), descreva essa parte de volta em cerca de 200-300 palavras, e depois volte às perguntas sobre a próxima parte. Reprodução e perguntas se alternam ao longo de toda a conversa; o último bloco cobre o que sobrou.

Só o que elas disseram entra como delas. Tudo que você preencheu entra como a sua proposta, com o seu motivo. Termine cada bloco perguntando o que está errado ou faltando.

Antes de enviar um bloco, verifique: ele descreve algo que elas vão olhar, como uma página, uma tela, uma grade ou uma impressão? Se sim, coloque um esboço em texto ao lado da descrição. Se a aparência em si for delas para decidir e elas ainda não viram a oferta do visual companion, envie a oferta (a mensagem própria, abaixo) e guarde o bloco para a próxima mensagem. Depois que aceitarem, coloque um mockup ao lado da descrição.

## Dimensione o trabalho

Depois que entender o que elas querem e elas tiverem escolhido uma abordagem, diga, em palavras simples, o tamanho do trabalho. Elas podem sobrescrever isso.

| Tamanho | O documento de design |
|------|----------------|
| Uma mudança que você mostrou inteira | nenhum: a mudança mostrada é o design |
| Uma mudança pequena | um curto: o que vocês já cobriram juntos, por escrito |
| Um projeto | o design completo por escrito (abaixo) |

Curto ou completo, o documento de design tem uma parte de **Abordagens**: as duas ou três maneiras que você considerou para construir, o que cada uma troca, qual elas escolheram e por quê. Elas escolhem na conversa, antes de você escrever o documento.

Se crescer no meio da tarefa, pare, diga isso e suba um nível de tamanho.

Se isso for realmente vários projetos independentes, diga isso, combine uma ordem e faça brainstorm de um por vez.

## O design escrito

Escreva um documento simples que um construtor talentoso no domínio conseguiria usar de base para planejar sem voltar ao seu parceiro humano. Cubra:

- a intenção é o porquê
- objetivos, não objetivos e anti-objetivos
- restrições
- abordagens (acima)
- as partes do como que elas decidiram, como elas decidiram
- o que sobra para o construtor

Para uma mudança pequena, o design curto cobre os mesmos pontos, uma ou duas linhas cada, e vai direto para o seu parceiro humano, sem o builder check.

**Onde ele fica:** em um repo de software,
`docs/blaze/specs/YYYY-MM-DD-<topico>-design.md`, commitado por caminho para que nada
que já estiver staged entre junto:
`git add -- "<caminho>" && git commit -m "<mensagem>" -- "<caminho>"`.
Caso contrário, escolha um lugar sensato e diga onde. As preferências do seu parceiro
humano sobrepõem as duas.

**Builder check** (para um projeto): despache um subagent novo, com a ferramenta `Agent`
do Qoder, usando `builder-check-prompt.md` deste diretório. Quando você disser ao seu
parceiro humano que está escrevendo o documento, diga que um revisor vai lê-lo primeiro e
que você pode voltar uma vez com algumas perguntas. Não entregue o documento antes de o
check voltar. Separe o que o construtor perguntou em três montes:

- **Já respondido** pela conversa ou pelo projeto: coloque a resposta no documento.
- **Menor:** um construtor sensato resolveria sem mudar o que é construído. Resolva você
  mesmo e marque no documento como a sua decisão.
- **Deles:** só o seu parceiro humano pode responder, e a resposta muda o que é construído.

Traga o monte "deles" em uma mensagem, o mais importante primeiro. Atualize o documento
com as respostas e então entregue, com uma lista curta das decisões que você tomou, para
que eles possam conferir enquanto leem. Essa é a única rodada de perguntas que o check
produz. Sem ferramenta de subagent, leia o documento você mesmo como esse construtor.

<HARD-GATE>
Nada é construído até que o seu parceiro humano aprove o design: a própria mudança
quando você a mostrou inteira, o documento de design curto para uma mudança pequena, o
completo para um projeto.
Construir inclui escrever código de produto, scaffolding, instalar dependências, criar
projetos e invocar uma skill de implementação. Ler e explorar tudo bem.
Duas exceções. Se elas optaram por não responder às perguntas, a skill termina e o
gate vai com ela. Um spike que elas aprovaram pode ser construído; ele permanece
rotulado como descartável, e guardar o que ele produziu é um novo pedido que volta
por este gate.
Depois que o documento de design for aprovado, o próximo passo é o plano: invoque
`blaze:writing-plans` e nenhuma outra skill.
</HARD-GATE>

## Red Flags

| Pensamento | Realidade |
|---------|---------|
| "Vou oferecer um menu do que elas podem querer" | Opções conduzem. Faça-as descrever primeiro. |
| "Vou preencher padrões sensatos" | Bom. Diga em voz alta. Um padrão que elas nunca ouviram é um que elas não poderiam rejeitar. |
| "Elas podem precisar de mais do que pediram" | Elas disseram o que querem. Anote o limite em uma linha e construa o que pediram. |
| "Já respondi as perguntas delas, então vou escrever o documento" | Exponha as abordagens primeiro, em uma mensagem só sua (ou, quando nada estava em aberto desde o início, no design curto da sua primeira mensagem). |
| "Devo explicar o processo primeiro" | Faça sua pergunta. O processo se mostra. |
| "Elas disseram 'parece bom' para a ideia" | A aprovação cobre o que você mostrou. Um documento de design que você não escreveu não está aprovado. |
| "O spike funciona, vou continuar construindo em cima dele" | Guardar é um novo pedido. Volte pelo gate. |

## Visual Companion

Uma aba de navegador para mostrar mockups, diagramas e protótipos. É uma ferramenta,
não um modo: aceitar não manda toda pergunta para o navegador.

**Ofereça no momento certo.** Ofereça na primeira vez que um dos momentos acima surgir,
nunca de saída. A oferta é uma mensagem só sua, sem mais nada:

> "Isso pode ficar mais fácil se eu mostrar. Quer que eu abra uma aba do navegador com alguns mockups?"

Se recusarem, fique no texto e não ofereça de novo, a não ser que elas levantem o assunto.

**Por pergunta, pergunte: elas entenderiam isso melhor vendo?**
Mockups, layouts, diagramas e designs lado a lado vão para o navegador. Requisitos,
escopo, trade-offs e escolhas conceituais ficam no texto. Uma pergunta sobre UI não é
automaticamente uma pergunta visual.

Se aceitarem, leia `visual-companion.md` neste diretório antes de iniciar o servidor.

**Iniciar o servidor:** no Windows, `node scripts/server.cjs`; em Unix/macOS/Linux,
`bash scripts/start-server.sh --project-dir "${QODER_PROJECT_DIR}" --open`.
Os detalhes de cada plataforma estão em `visual-companion.md`.


