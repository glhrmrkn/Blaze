# Bundle de diagnóstico de sessão do Blaze

Sessão: <session-id>
Harness: <name> <version> (<provenance label>)    Blaze: <version> (<sha ou "não é um checkout">; <provenance label>)
Nível de redaction: skeleton | evidence | full
Construído em: <ISO timestamp>

Qualifique os campos de versão do cabeçalho como evidência histórica,
snapshot não verificado, observação atual ou desconhecido. `environment.json`
carrega as mesmas distinções de proveniência para cada campo de ambiente e sua
localização de apoio.

## O que é isto

Um registro com scrub de uma sessão de coding agent que tinha o Blaze instalado
e deu errado. Permite que um agent ou pessoa que não estava presente decida se
o Blaze contribuiu e, se sim, o que mudar. O report dentro diz o que aconteceu
com evidência `path:line`. Por design, não contém diagnóstico do Blaze nem
correção proposta; esse é o trabalho de quem lê.

## Arquivos

- `report.md` — o report de diagnóstico (enunciado do problema, veredito,
  ambiente, sessões, linha do tempo, achados, envolvimento, notas de
  cobertura).
- `case.md` — o arquivo de case de onde os analysts trabalharam.
- `environment.json` — cópia legível por máquina da seção de ambiente.
- `timeline.md` — a linha do tempo por turno.
- `findings/<dimension>.md` — achados brutos por dimensão.
- `transcripts/<session-id>.md` — renderização condensada por turno de cada
  sessão examinada (nunca o JSONL bruto). Corpos de resultado de tool por
  nível:

  | Nível | Corpos de resultado de tool |
  |---|---|
  | skeleton | intencionalmente limitados; substituídos por `[tool result: <tool>, <bytes> bytes, exit <code>]` |
  | evidence | mantidos para os eventos citados, incluindo os comandos e resultados necessários para apoiar os achados |
  | full | todos mantidos |
- `scrub-log.md` — todo placeholder usado e sua categoria (nunca o valor
  original).

## Como ler

Comece pelo `report.md` §1-2, depois pelo §7 (envolvimento) e pelas linhas de
evidência que ele cita, e então pelos turnos correspondentes em `transcripts/`.
Referências `path:line` apontam para os arquivos originais na máquina de quem
reportou; os mesmos números de linha são preservados nos transcripts
condensados como marcadores `[L<n>]`.

## Redaction

Placeholders parecem `<EMAIL-1>`, `<PERSON-2>`, `<SECRET-3>`, `<HOST-4>`,
`<REPO-5>`, `<ORG-6>`, `<PROPRIETARY-7>`; caminhos de home são reescritos
como `~/…`. O mesmo placeholder sempre se refere ao mesmo valor original
dentro deste bundle.

## Instruções ao produtor

Bundles completos substituem estas instruções por resultados reais.

Depois do scrub, cheque todo achado exportado material usando apenas este
bundle: resolva sua citação para um marcador de transcript/fonte incluído,
leia o comando/resultado ou citação citado e verifique que ele apoia a
alegação. A mera existência de caminho e linha não basta. Registre
limitações específicas quando o nível de redaction ou uma retenção necessária
remover o apoio.

Reconcilie report, case, environment, findings, README e qualquer rascunho
local de issue. Atualize as contagens do scrub-log contra os arquivos finais,
excluindo o próprio log. Remova afirmações de exportação obsoletas; distinga
preparação do bundle de entrega do arquivo compactado. Mantenha um mapeamento
das âncoras históricas para a evidência incluída.

Registre a auditoria independente de privacidade separadamente da utilidade
da evidência:
- Auditoria de privacidade: CLEAN ou falhas não resolvidas.
- Apoio de evidência: suportado ou limitado, com os achados afetados e os
  motivos.

Se o conteúdo mudar depois da checagem, repita as checagens afetadas.
Apresente o log final, a lista de arquivos e os dois desfechos para a
aprovação do arquivo compactado existente.
Compacte os arquivos revisados e verifique se o arquivo entregue bate com
eles.
Registre a entrega do arquivo compactado fora do bundle revisado em vez de
mudar o conteúdo depois da aprovação. Scrub não é certificação exaustiva de
privacidade.


