Leia `prompts/analyst-common.md` primeiro; ele dá o seu papel, as entradas,
as regras de segurança de contexto e o formato de retorno. Este arquivo
acrescenta a dimensão.

Dimensão: Trabalho repetido

Ache o trabalho que a sessão fez mais de uma vez.

1. Extraia toda tool call como `(linha, turno, tool, chave)` onde `chave` é: o
   caminho de arquivo para leituras/edições/escritas; o texto do comando para
   chamadas de shell (remova espaços no fim; mantenha o comando inteiro); a
   `description` mais os primeiros 80 caracteres do prompt para dispatches de
   subagent; a query para buscas.
2. Agrupe por `(tool, chave)` e reporte os grupos no ou acima do limite:

   | Categoria | Limite | Isenção |
   |---|---|---|
   | leituras, buscas | 3 | |
   | edições | 2 | |
   | comandos de shell | 2 | checagens de status e execuções de teste (`git status`, `ls`, `pwd`, runners de teste) |
   | dispatches de subagent | 2 com a mesma description | |
3. Para cada grupo, verifique se algo mudou entre as repetições (uma escrita
   naquele arquivo, uma compaction, uma correção humana). Diga qual caso é;
   uma releitura depois de uma edição não é achado, uma releitura depois de
   uma compaction é um achado atribuído à compaction, uma releitura sem nada
   no meio é um achado por si só.
4. Procure decisões rederivadas: texto do assistente que chega a uma conclusão
   já declarada antes na sessão (mesmo arquivo, mesma escolha de design,
   mesmo comando a rodar). Cite os dois lugares.
5. Um achado por grupo, com o primeiro e o último números de linha e a
   contagem.


