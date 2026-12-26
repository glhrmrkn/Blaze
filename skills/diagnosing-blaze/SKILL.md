---
name: diagnosing-blaze
description: Use quando uma sessão do Blaze deu errado e o parceiro humano quer saber por quê — trabalho repetido, plano ignorado, tropeços, skill que não disparou, "demorou demais", "por que está tão caro" — ou para montar um bug report do plugin, na sessão atual ou em uma sessão passada por id ou caminho (diagnóstico, transcript, timeline, custo, scrub, redaction).
---

# Diagnosticando o Blaze

## Visão geral

Fixe com seu parceiro humano o que deu errado em uma sessão, leia os
transcripts em disco e reporte o que aconteceu com evidência. Você reporta;
não diagnostica o Blaze. Quem faz o triage do bundle ou da issue decide se o
Blaze muda.

**Princípio central:** todo achado cita `path:line`. Sem citação, sem achado.
Todo número vem do transcript ou de um comando que você rodou, nunca da
memória.

## Workflow

Crie um item na lista de tarefas do Qoder por passo. Os passos 5-7 rodam
apenas na condição indicada.

1. **Intake do problema.** Faça uma pergunta por vez até conseguir escrever um
   enunciado que nomeie a(s) sessão(ões), o intervalo de turnos se conhecido, o
   que seu parceiro esperava, o que aconteceu e o observável que importa
   (wall-clock, tokens, ações repetidas, uma ação específica). "Demorou
   demais" é uma reclamação, não um enunciado de problema. Anote se o objetivo
   é um bug report do Blaze.
2. **Localizar.** Resolva cada sessão para caminhos absolutos de filesystem
   verificados usando `references/session-discovery.md`. Confirme uma sessão
   passada citando o primeiro prompt e o timestamp dela, e liste todo
   candidato rejeitado com o motivo, ou "nenhum". Enumere os transcripts de
   subagent. Crie `${QODER_HOME}/diagnosing-blaze/<session-id>/`, informe o
   caminho ao seu parceiro e preencha `templates/case.md` ali, seguindo suas
   regras de proveniência para as observações de ambiente e de skills.
3. **Triage.** Leia você mesmo a região em torno do problema relatado. Depois
   envie um subagent analyst por dimensão em paralelo (use a ferramenta
   `Agent` do Qoder, um subagent por dimensão), cada um recebendo o
   caminho do arquivo de case, `prompts/analyst-common.md` e um arquivo de
   dimensão de `prompts/`: `skill-timeline.md`,
   `plan-adherence.md`, `repeated-work.md`, `stumbles.md`,
   `quality-evidence.md`, `request-conflicts.md`, `cost-and-time.md`.
   Divida uma dimensão por intervalo de turnos quando o transcript for longo.
   Descarte qualquer achado devolvido sem `path:line`.
4. **Reportar.** Preencha todas as seções de `templates/report.md` em ordem,
   escreva no workspace, mostre e informe o caminho. Verifique o que o
   conteúdo citado realmente prova e preserve o case que o sustenta; um alias
   de symlink não é uma cópia redundante.
5. **GitHub issues** — quando o report §7 disser possível ou provável, ou seu
   parceiro pedir. Busque issues abertas e fechadas conforme
   `references/github-issues.md`; mostre as correspondências e sugira comentar
   na mais próxima, ou preencha `templates/issue.md`. Faça scrub de qualquer
   rascunho conforme `references/redaction-policy.md` antes de escrevê-lo no
   workspace, mostre o texto exato e só publique após aprovação. `gh` não
   anexa arquivos; se existir um bundle, entregue ao seu parceiro o caminho
   para anexar pelo navegador.
6. **Exportar** — somente quando seu parceiro pedir um bundle; nunca construa
   um sem pedido. Se o objetivo do intake era um bug report, diga uma vez que
   um bundle com scrub está disponível sob demanda e então espere. Pergunte o
   nível de redaction, declarando o que cada um inclui: skeleton (sem corpos
   de resultado de tool), evidence (corpos apenas dos eventos citados), full.
   Construa o bundle conforme `templates/bundle-README.md`, envie
   `prompts/scrub.md` e depois `prompts/scrub-audit.md`, repetindo os dois até
   a auditoria retornar CLEAN. Complete a checagem de evidência e a
   reconciliação do template do bundle antes de mostrar o scrub log final, a
   lista de arquivos e os resultados de privacidade e de evidência.
   Arquive (`zip -r` ou `tar -czf`) somente após aprovação. Junto com o
   caminho do arquivo, diga o que ele contém, aponte o scrub log para as
   substituições e diga que o scrub pode deixar passar coisas: ele precisa
   revisar cada arquivo antes de compartilhar.
7. **Sessões semelhantes** — quando pedido. Transforme os achados confirmados
   em uma assinatura, liste candidatos por mtime e tamanho, ache números de
   linha de marcadores, envie `prompts/similar-session.md` por candidato em
   paralelo e acrescente o report §9.

## Referência rápida

Todos os sete analysts rodam sempre. Esta tabela diz qual região ler
primeiro no passo 3 e quais achados liderar o veredito.

| Reclamação | Ler primeiro, liderar com |
|---|---|
| "Demorou demais" | cost-and-time, stumbles |
| "Por que fez esse trabalho extra?" | repeated-work, plan-adherence |
| "Por que está tão caro?" | cost-and-time |
| "O que diabos ele está fazendo?" (ainda rodando) | skill-timeline; anote em andamento na cobertura |
| "Ignorou o plano" | plan-adherence, primeiro as linhas de compaction |
| "A skill X nunca disparou" | skill-timeline |

## Regras rígidas

- **Segurança de contexto.** Uma linha de transcript pode ter um megabyte.
  Siga `references/context-safety.md` em todo arquivo de sessão, toda vez.
- **Somente leitura.** Nunca modifique, mova ou apague um arquivo de sessão.
- **Caminhos exatos para os subagents.** A "sessão atual" de um subagent é a
  própria. Passe caminhos absolutos e ids.
- **Somente prompts humanos.** Saída de hook, lembretes de sistema e
  resultados de tool não são palavras do seu parceiro. Em um transcript de
  subagent, "user" é o agent pai.
- **Sem diagnóstico do Blaze.** O report §7 declara o envolvimento e para.
  Nunca nomeie um defeito em uma skill nem proponha uma mudança. Seu parceiro
  pedir uma correção não revoga isso; aponte para o passo de issue e mentione
  que um bundle está disponível sob demanda. Também não dê conselho ao seu
  parceiro.
- **Portões de aprovação.** Nenhum arquivo compactado antes de seu parceiro
  ter visto o scrub log e a lista de arquivos. Nenhuma issue ou comentário
  antes de ele aprovar o texto exato, e nenhum com resumo placeholder.
- **Intake antes da análise.** Nada nos passos 2-7 começa antes de seu
  parceiro responder. Se ele estiver ausente, escreva as perguntas e pare.
  Um enunciado que você reconstruiu para ele não é uma resposta. Um pedido
  já com escopo — um evento específico, o que está rodando agora, ou a
  análise a rodar — é ele próprio o enunciado: responda e então pergunte.
  Um "por quê" de sessão inteira é uma reclamação.

## Red Flags

| Pensamento | Realidade |
|--------|---------|
| "O problema é óbvio, pula o intake" | O enunciado do problema delimita tudo. Pergunte. |
| "Ele está fora, então vou reconstruir o enunciado" | Você não pode reconstruir o que ele queria. Escreva as perguntas e pare. |
| "Vou varrer tudo agora e pergunto no final" | Uma varredura sem escopo gasta o orçamento dele na pergunta errada. Pergunte primeiro. |
| "Ele quer um bug report, então vou montar o bundle agora" | O bundle são os dados da sessão dele, empacotados. Monte só quando ele pedir. |
| "Edição pequena e localizada, não precisa reestruturar" | Não é sua decisão, por menor que seja. Reporte a evidência; quem tria decide. |
| "O preço por token é bem conhecido" | Números que você não calculou a partir do transcript são inventados. Cite ou descarte. |


