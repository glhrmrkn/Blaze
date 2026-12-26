---
description: Escreve um plano de implementação executável a partir de um requisito ou ideia. Use quando o trabalho tem mais de uma etapa, quando o usuário pede um plano, ou antes de começar uma feature non trivial.
---

# Blaze — plano

O texto digitado pelo usuário depois deste comando é o **requisito** a ser planejado.

1. Se o requisito ainda for vago, faça o `brainstorming` antes (a skill define design, alternativas e critérios de aceite). Não invente escopo.
2. Escreva o plano em `docs/plans/<YYYY-MM-DD>-<slug>.md` (crie a pasta se necessário), com o formato da skill `writing-plans`:
   - Contexto e objetivo (1 parágrafo).
   - Critério de aceite: checks verificáveis (`[ ] comando → resultado esperado`).
   - Tarefas numeradas, cada uma com: arquivos tocados, mudança exata, como verificar, dependências.
   - Ordem de execução e pontos de decisão que precisam do usuário.
   - Fora de escopo.
3. Cada tarefa deve ser executável em uma sessão curta e ter um critério de verificação objective.
4. Resolva ambiguidades da própria seção "Decisões em aberto" do plano; não deixe ambiguidade no texto do plano sem marca-la.
5. Responda em até 5 linhas: caminho do plano, número de tarefas, primeira tarefa, critério de aceite geral.

Detalhe completo: skills `brainstorming` e `writing-plans`.


