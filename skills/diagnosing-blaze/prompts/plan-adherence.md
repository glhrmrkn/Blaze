Leia `prompts/analyst-common.md` primeiro; ele dá o seu papel, as entradas,
as regras de segurança de contexto e o formato de retorno. Este arquivo
acrescenta a dimensão.

Dimensão: Aderência ao plano

Recupere o plano que a sessão combinou e então mapeie cada passo do plano
para o que aconteceu. "Plano" aqui significa qualquer curso de ação
combinado, não commits de git.

1. Ache o plano combinado: um design ou plano combinado no chat (procure o
   texto do assistente antes de um "sim/ok/manda" humano), um arquivo de spec
   ou plano escrito durante a sessão (tool calls que escrevem sob `docs/`,
   `plans/`, `specs/`, ou qualquer arquivo que o humano nomeou), um registro
   de lista de tarefas cujo significado foi estabelecido no arquivo de case,
   ou qualquer checklist numerada em texto do assistente. Cite cada passo do
   plano com seu `path:line`.
2. Marque eventos estruturais entre o plano e sua execução: eventos de
   compaction identificados na descoberta, resumes, turnos abortados e
   dispatches de sessões associadas. Anote seus números de linha; deriva do
   plano logo após um desses é um achado distinto.
3. Para cada passo do plano, ache as tool calls e o texto do assistente que o
   executaram, ou estabeleça que nenhuma fez. Reporte:
   - passos pulados (nenhuma execução encontrada; cite o passo do plano);
   - passos executados fora de ordem (os números de linha mostram a ordem);
   - passos alterados em silêncio (a execução difere do passo do plano de
     um jeito que o assistente nunca anunciou; cite os dois);
   - passos inventados (trabalho feito que nenhum passo do plano cobre);
   - deriva imediatamente após um evento estrutural (cite a linha do evento
     e a primeira ação divergente).
4. Se não houver plano recuperável, diga isso como o único achado, com as
   linhas que você checou.


