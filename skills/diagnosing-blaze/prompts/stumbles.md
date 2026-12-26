Leia `prompts/analyst-common.md` primeiro; ele dá o seu papel, as entradas,
as regras de segurança de contexto e o formato de retorno. Este arquivo
acrescenta a dimensão.

Dimensão: Tropeços

Ache cada ponto em que a sessão parou de avançar.

Fontes, cada uma usando os significados de registro evidenciados no arquivo de
case e os comandos de extração para localizar números de linha:
- resultados de tool marcados como erro, códigos de saída diferentes de zero,
  ou registros explícitos de falha;
- comandos de shell que falharam (saída diferente de zero no resultado,
  "command not found", "No such file");
- retries: a mesma tool call reemitida dentro do mesmo turno depois de um
  erro;
- edições revertidas: uma edição seguida de uma edição que restaura o
  conteúdo anterior, ou `git checkout`/`git restore`/`git revert`/`git reset`
  em um arquivo que a sessão tocou;
- retrocesso em texto do assistente ("na verdade", "deixa eu fazer de outro
  jeito", "aquilo estava errado", "eu li errado");
- correções humanas: um prompt humano que contradiz ou corrige a ação
  imediatamente anterior do assistente;
- negações de permissão, falhas de hook, erros de API, rate limits, turnos
  abortados, e overflow de contexto ou compaction disparados no meio da
  tarefa.

Para cada tropeço, reporte a linha, o turno, o que falhou e o que aconteceu
depois (recuperado no mesmo turno / recuperado mais tarde na linha N / nunca
recuperado). Agrupe falhas repetidas idênticas em um achado com uma contagem.


