# Diagnóstico de sessão: <session-id>

Caminho do report: ${QODER_HOME}/diagnosing-blaze/<session-id>/report.md
Escrito em: <ISO timestamp>

## 1. Enunciado do problema (OBRIGATÓRIO)

<Copiado do arquivo de case.>

## 2. Veredito do triage (OBRIGATÓRIO)

<O que a evidência mostra que aconteceu em torno do problema relatado. Prosa,
com `path:line` depois de cada alegação. Declare a confiança: alta / média /
baixa, e o que a elevaria. Nenhuma afirmação sobre o que o Blaze deveria
fazer.>

## 3. Ambiente (OBRIGATÓRIO)

- OS:
- Harness e versão:
- Modelos vistos:
- Raiz de instalação / versão / git sha do Blaze:
- Arquivos de skill lidos ou injetados (tabela sha1 do arquivo de case):
- Outros plugins, extensions, servidores MCP:
- Arquivos de instrução presentes (somente caminhos):

Rotule todo campo de ambiente e toda observação de skill como evidência
histórica, snapshot não verificado, observação atual ou desconhecido, e
registre sua localização de evidência de apoio.

## 4. Sessões examinadas (OBRIGATÓRIO)

| Papel | Session id | Caminho absoluto | Linhas | Bytes |
|---|---|---|---|---|

Candidatos rejeitados: <id — caminho — por que>, ou "nenhum".

## 5. Linha do tempo (OBRIGATÓRIO)

Uma linha por prompt digitado por humano. A coluna de eventos lista skills
invocadas, subagents despachados, compaction, erros, resumes, abortos.

| Turno | Linha | Hora | Pedido (uma linha) | Eventos |
|---|---|---|---|---|

## 6. Achados (OBRIGATÓRIO, uma subseção por dimensão)

Cada achado:
```
- achado: <uma frase>
  evidência: <path:line> — "<citação curta>"
  turnos: <primeiro>–<último>
  confiança: alta | média | baixa
```
Uma dimensão sem nada a reportar diz `nenhum achado — checado: <o que foi checado>`.

### 6.1 Linha do tempo de skills
### 6.2 Aderência ao plano
### 6.3 Trabalho repetido
### 6.4 Tropeços
### 6.5 Evidência de qualidade
### 6.6 Conflitos de pedido
### 6.7 Custo e tempo
### 6.8 Outros plugins e skills usados

## 7. Envolvimento do Blaze (OBRIGATÓRIO)

não indicado | possível | provável

Linhas de evidência: <lista de path:line>. Esta seção declara apenas o
envolvimento. Não nomeia defeito e não propõe mudança.

## 8. Notas de cobertura (OBRIGATÓRIO)

- Não lido: <intervalos, arquivos e por que>
- Features do harness indisponíveis: <lista ou nenhuma>
- A sessão estava em andamento no momento da leitura: yes/no
- Para seu parceiro humano conferir: <lista ou nenhuma>

## 9. Sessões semelhantes (só quando pedido)

| Session id | Caminho | Data | Harness | Casou | Não casou |
|---|---|---|---|---|---|


