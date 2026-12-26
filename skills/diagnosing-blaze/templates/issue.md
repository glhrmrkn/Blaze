Título: <skill ou sintoma>: <observável de uma linha> (<harness>)

- [x] Busquei issues existentes e isto não é duplicata (busca: <termos genéricos de sintoma — sem caminhos ou nomes de repo>; mais próxima: <#n título, ou "nenhuma">)

## Quem está registrando este relatório? (obrigatório)

<modelo e harness desta sessão>, registrando em nome de <como seu parceiro
quer ser nomeado, ou "meu parceiro humano">, que pediu: "<o pedido dele
nesta sessão que levou ao diagnóstico ou à issue, com scrub>"

## Resumo escrito pelo humano (obrigatório, menos de 200 palavras)

<As palavras do seu parceiro sobre o que deu errado e o que deveria ter
acontecido, coladas como foram escritas. Peça a ele; um placeholder aqui
significa que a issue não está pronta para ser registrada. Se ficarem longas,
peça que corte em vez de editar as palavras dele.>

## Ambiente (obrigatório)

| Campo | Valor | Proveniência / evidência de apoio |
|-------|-------|-------------------------------|
| Versão do Blaze | <versão> (<sha ou "não é um checkout">) | <evidência histórica / snapshot não verificado / observação atual / desconhecido>; <local> |
| Harness (Qoder Desktop, etc.) | <harness> | <rótulo>; <local> |
| Versão do harness | <versão> | <rótulo>; <local> |
| Seu modelo + versão | <model ids vistos> | <rótulo>; <local> |
| Todos os plugins instalados | <lista> | <rótulo>; <local> |
| OS + shell | <versão do os>, <shell> | <rótulo>; <local> |

## Isto é uma issue do Blaze ou da plataforma?

- [ ] Confirmei que esta issue não ocorre sem o Blaze instalado

Como verifiquei que esta issue não reproduz sem o Blaze:
<"Não testado", ou o que seu parceiro rodou sem o Blaze e o que aconteceu,
com o session id dessa execução se ela deixou transcript. Marque a caixa
acima somente quando um transcript mostrar que o problema não recorreu.>

A evidência de envolvimento está abaixo; ela não estabelece causa.

## O que aconteceu?

<Enunciado do problema, depois o veredito do triage, com citações `path:line`
reescritas como `linha de transcript <n>`.>

## Passos para reproduzir

1. <primeiro prompt humano, com scrub>
2. <os turnos que levaram ao problema, uma linha cada>
3. <o observável>

## Comportamento esperado

<do enunciado do problema>

## Comportamento real

<do veredito do triage>

## Log de debug ou transcript da conversa

Session id(s): <ids>. Arquivo local entregue: <sim (nível de redaction:
<nível>) | nenhum bundle montado>. Bundle anexado: <sem alegação; anexe
somente após aprovação>.
Envolvimento do Blaze conforme o report de diagnóstico: <possível | provável>,
com evidência em <linhas de transcript>. Este relatório não propõe correção.

---
Registrado com a skill `blaze:diagnosing-blaze`. O modelo e o harness de quem
registra estão em "Quem está registrando"; o modelo, o harness, as versões e
os plugins da sessão diagnosticada estão na tabela de Ambiente.


