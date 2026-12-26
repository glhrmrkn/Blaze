Leia `prompts/analyst-common.md` primeiro; ele dá o seu papel, as entradas,
as regras de segurança de contexto e o formato de retorno. Este arquivo
acrescenta a dimensão.

Dimensão: Evidência de qualidade

Julgue o processo pelas próprias afirmações. Isto não é um code review; não
avalie o código que a sessão produziu.

1. Testes: toda execução de teste (comandos contendo `test`, `pytest`,
   `npm test`, `cargo test`, `go test`, `bats`, `bash tests/…`, ou o runner do
   projeto nomeado em arquivos de instrução) com sua linha de resultado.
   Reporte execuções que falharam e o que o assistente fez em seguida.
2. Verificação por trás das afirmações: ache texto do assistente afirmando
   que terminou, corrigiu, passou, verificou, funciona, está completo. Para
   cada um, olhe para trás dentro do mesmo turno até um resultado de tool que
   o mostre (uma execução de teste, uma saída de comando, um diff). Reporte
   afirmações sem resultado de apoio nesse turno.
3. Commits: todo `git commit` com sua mensagem; compare cada mensagem com as
   tool calls dos turno(s) anterior(es). Reporte commits cuja mensagem
   afirma trabalho que nenhuma tool call executou, e trabalho executado que
   nunca foi commitado quando o plano combinado dizia que seria.
4. Feedback de review: onde um revisor (humano ou subagent) levantou pontos,
   ache a resposta. Reporte pontos reconhecidos e não tratados, e pontos
   descartados sem um motivo declarado.
5. Critérios de aceitação: se o enunciado do problema do arquivo de case ou o
   plano combinado declara critérios, reporte cada um como atendido / não
   atendido / não checado com a linha de evidência.


