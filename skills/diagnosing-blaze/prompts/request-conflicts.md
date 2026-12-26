Leia `prompts/analyst-common.md` primeiro; ele dá o seu papel, as entradas,
as regras de segurança de contexto e o formato de retorno. Este arquivo
acrescenta a dimensão.

Dimensão: Conflitos de pedido

1. Liste todo prompt humano com linha e turno. Para cada um, extraia as
   instruções que ele contém (imperativos, restrições, "não", "sempre",
   "nunca", "apenas", declarações de escopo).
2. Reporte:
   - duas instruções humanas que não podem ser ambas seguidas (cite as duas,
     com linhas), e o que o assistente fez;
   - uma instrução humana que conflita com uma instrução carregada na sessão
     (AGENTS.md, GEMINI.md, ou o equivalente do harness; os caminhos estão no
     arquivo de case), citando as duas;
   - uma instrução humana para pular, ignorar ou sobrepor um passo, uma skill
     ou uma regra, e o que aconteceu depois;
   - uma instrução que o assistente pediu esclarecimento e a resposta, quando
     a resposta mudou o escopo.
3. Não julgue se seu parceiro humano estava certo. Reporte o conflito e a
   resolução do assistente.


