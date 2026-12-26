# Descobrindo o histórico de sessões

Resolva a sessão que seu parceiro humano nomeou usando as ferramentas e as
informações disponíveis neste ambiente. Seu conhecimento pode sugerir onde
procurar; verifique o resultado contra o histórico real.

Use as ferramentas de sessão expostas pelo harness, o armazenamento
configurado, a ajuda local, a documentação ou uma inspeção de filesystem
limitada. Meça os arquivos antes de ler o conteúdo e siga context-safety.md.
Inspecione arquivos compactados ou índices quando o ambiente apontar para eles.
Um caminho utilizável fornecido não precisa de outra busca.

Confirme a identidade usando o session id disponível, o diretório de trabalho,
os timestamps e o conteúdo da conversa correspondente. Recência, sozinha, não é
confirmação. Distinga a sessão pedida de suas sessões filhas e de candidatos
não relacionados. Peça um fato identificador faltante quando a evidência
disponível não conseguir distinguir.

Para cada fonte de filesystem, obtenha o caminho absoluto completo a partir do
ambiente, com a abreviação de home e as variáveis expandidas. Use esse mesmo
caminho no registro do case e na resposta de descoberta que você dá ao seu
parceiro humano.

Estabeleça os significados de registro necessários para a investigação pedida a
partir de registros observados ou de documentação. Distinga mensagens humanas
de mensagens injetadas, resultados de tool e o dispatch de um agent pai.
Case tool calls com seus resultados. Estabeleça a semântica dos contadores de
uso antes de calcular totais. Não infira um formato a partir de outro harness
nem transforme um campo ausente em zero.

Registre no arquivo de case as fontes exatas, os significados de campo
relevantes, os locais dos registros de apoio, as sessões associadas, os
candidatos plausíveis rejeitados e a informação não resolvida. Leitores
seguintes usam esse registro em vez de repetir a descoberta. Se o histórico
faltar, for inacessível ou ambíguo, declare a limitação específica e peça o
caminho, export ou detalhe identificador que falta.

## Onde os transcripts vivem no Qoder Desktop

No Qoder Desktop as sessões ficam na pasta de dados do usuário. Nunca fixe um
caminho absoluto: resolva `${QODER_HOME}` (diretório de dados do Qoder do
usuário atual) e use busca relativa a ele.

- `Glob` com padrão `${QODER_HOME}/**/*.jsonl` para localizar transcripts de
  sessão em qualquer subpasta de dados.
- `Glob` com padrão `${QODER_HOME}/**/workspaces/**` para localizar sessões
  escopadas por workspace/projeto.
- `Glob` com padrão `${QODER_HOME}/**/sessions/**` para localizar sessões de
  subagent e sessões derivadas.
- `Glob` com padrão `${QODER_HOME}/**/transcripts/**` para localizar cópias
  condensadas de transcript, quando existirem.

Confirme cada resultado antes de confiar nele: leia o índice, o cabeçalho ou o
primeiro registro do arquivo candidato e confira o session id, o diretório de
trabalho e o timestamp contra o pedido do seu parceiro. Arquivos em subpastas
de cache, backup ou `tmp` são candidatos fracos: trate-os como rejeitados até
que a identidade bata.

Guarde o caminho absoluto resolvido de cada arquivo usado no registro do case
(`templates/case.md`), para que os subagents e o report apontem para o mesmo
arquivo.


