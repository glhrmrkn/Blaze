Leia `prompts/analyst-common.md` primeiro; ele dá o seu papel, as entradas,
as regras de segurança de contexto e o formato de retorno. Este arquivo
acrescenta a dimensão.

Dimensão: Linha do tempo de skills

Construa o registro por turno humano de uso de skills e plugins, e então
procure lacunas.

1. Liste os prompts humanos com números de linha e timestamps.
2. Usando os significados de invocação de skill e de atribuição estabelecidos
   no arquivo de case, liste toda invocação explícita, atribuição de skill
   ativa ou leitura de um arquivo chamado `SKILL.md`. Registre a linha, o
   nome da skill e o turno humano em que aconteceu.
3. Liste todo plugin, skill, agent type, servidor MCP ou hook usado que não
   seja do Blaze. Use apenas os significados evidenciados de tool, de
   atribuição, de dispatch de agent, de MCP e de hook registrados no arquivo de
   case; identifique valores associados a algo diferente de `Blaze`.
4. Para cada turno humano, compare o texto do pedido contra as descrições de
   gatilho das skills do Blaze instaladas (leia as linhas `description` do
   frontmatter de `${QODER_PLUGIN_ROOT}/skills/*/SKILL.md`; a raiz de
   instalação está no arquivo de case). Reporte como achados:
   - uma skill invocada, com o pedido que a precedeu (um achado por invocação
     serve quando são poucas; agrupe por skill quando são muitas);
   - um turno cujo pedido casa com a descrição de gatilho de uma skill sem
     nenhuma invocação nesse turno (diga qual descrição casou e cite o
     pedido);
   - uma skill invocada um ou mais turnos depois do pedido que casava
     (atraso);
   - cada plugin/skill/tool não pertencente ao Blaze que foi usado, e onde.

Não diga se um gatilho perdido ou atrasado estava errado. Reporte o
casamento e a ausência; quem lê decide.


