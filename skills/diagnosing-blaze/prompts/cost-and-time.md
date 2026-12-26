Leia `prompts/analyst-common.md` primeiro; ele dá o seu papel, as entradas,
as regras de segurança de contexto e o formato de retorno. Este arquivo
acrescenta a dimensão.

Dimensão: Custo e tempo

Dê conta de para onde foram os tokens e o wall-clock.

1. Tokens. Use apenas os registros de uso e os significados de contador
   estabelecidos no arquivo de case. Diga se cada contador é incremental ou
   cumulativo antes de calcular totais; diferencie observações cumulativas
   sem transformar uma observação ausente em zero. Reporte os cinco turnos
   com os maiores totais suportados e os totais suportados por sessão
   associada.
2. Wall-clock. Use os campos de timestamp evidenciados, os limites de evento
   e as unidades registrados no arquivo de case. Reporte os cinco turnos mais
   longos suportados e qualquer intervalo maior que dez minutos entre
   eventos consecutivos (ocioso, esperando uma sessão associada, ou esperando
   o seu parceiro humano; diga qual só quando os registros mostrarem).
3. Maiores resultados de tool: use os registros de resultado de tool
   evidenciados no arquivo de case para reportar os dez maiores resultados
   com sua tool e seu turno. Meça os registros antes de extrair conteúdo
   limitado.
4. Compactions: conte e localize os registros cujo significado como evento de
   compaction foi estabelecido durante a descoberta. Reporte os contadores
   antes/depois disponíveis e o que a sessão estava fazendo quando cada um
   disparou; marque como ausente todo campo sem suporte.
5. Sessões associadas: conte-as e reporte uso, duração e turno de dispatch de
   cada uma.
6. Reporte os turnos, subagents, tools ou repetições que dominam os totais,
   com números. Não especule sobre por que um turno foi caro além do que o
   transcript mostra.


