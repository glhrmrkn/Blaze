# Case: <session-id>

Workspace: ${QODER_HOME}/diagnosing-blaze/<session-id>/
Created: <ISO timestamp>

## Enunciado do problema (combinado com seu parceiro humano)

<Um parágrafo. Nomeia a(s) sessão(ões), o intervalo de turnos se conhecido, o
que era esperado, o que aconteceu e o observável que importa: wall-clock,
tokens, ações repetidas, uma ação inesperada específica.>

O objetivo é um bug report do Blaze: yes | no

## Sessões

| Papel | Session id | Caminho absoluto | Linhas | Bytes | Maior linha (bytes) | Primeiro prompt (primeiros 120 chars) | Primeiro timestamp |
|---|---|---|---|---|---|---|---|
| main | | | | | | | |
| subagent | | | | | | | |

Candidatos rejeitados: <id — caminho — por que rejeitado>, ou "nenhum".

Sessão ainda rodando no momento da leitura: yes | no (mtime <ISO>, linhas <N>)

## Ambiente

- OS: <nome e versão>
- Harness: <nome> <versão>
- Modelos vistos: <model id — onde (main / subagent id)>
- Raiz de instalação do Blaze: <caminho>; versão <x.y.z>; git sha <sha ou "não é um checkout">
- Arquivos de skill lidos ou injetados durante a sessão:

| Skill / caminho de origem | sha1 ou indisponível | Proveniência | Local de apoio |
|---|---|---|---|

Rotule as observações de ambiente e de skill como evidência histórica,
snapshot não verificado, observação atual ou desconhecido. Cheque as notas de
proveniência fornecidas, os arquivos compactados e os corpos de skill capturados
antes de declarar informação histórica indisponível. Caminhos originais
ausentes não apagam cópias retidas. Versões/mtimes atuais não estabelecem
versões históricas; um corpo de skill capturado não autentica uma instalação
inteira.

- Outros plugins / extensions / servidores MCP configurados: <lista, ou "nenhum encontrado">
- Arquivos de instrução presentes (somente caminhos): <lista>

## Regras de segurança de contexto para todo leitor destes arquivos

- Siga `references/context-safety.md` antes de ler qualquer arquivo listado aqui.
- Em um transcript de subagent, "user" é o agent pai.

## Fontes descobertas e significados de registro

- Fontes consultadas: <caminho absoluto, tool, ajuda ou fonte de documentação>
- Comandos de extração ou queries: <comandos limitados ou queries de tool usados para cada fonte>
- Evidência de identidade do alvo: <session id, diretório de trabalho, timestamps, conteúdo correspondente e locais dos registros de apoio>
- Sessões associadas: <session id, relacionamento e locais dos registros de apoio, ou "nenhuma encontrada">
- Mensagens humanas: <formato do registro e evidência do seu significado>
- Mensagens injetadas e dispatches do agente pai: <formato do registro e evidência do seu significado>
- Mensagens do assistente: <formato do registro e evidência do seu significado>
- Tool calls e resultados: <formatos dos registros, como eles casam, e evidência desses significados>
- Contadores de uso: <campos, semântica incremental ou cumulativa, unidades e evidência, ou "indisponível">
- Timing: <campos, unidades, limites de evento e evidência, ou "indisponível">
- Outros registros relevantes: <modelos, versões, compactions, ou outros significados e evidência>
- Informação não resolvida: <informação faltante, inacessível, ambígua ou ausente, ou "nenhuma">


