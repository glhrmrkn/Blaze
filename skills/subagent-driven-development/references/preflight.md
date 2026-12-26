# A varredura pre-flight

Parte da skill `blaze:subagent-driven-development`. Rode-a uma vez, antes de
despachar a Task 1.

Antes de despachar a Task 1, varra o plano uma vez em busca de conflitos,
escrevendo o que você verificou enquanto verifica:

- tasks que se contradizem ou que contradizem as Global Constraints do
  plano
- algo que o plano exige explicitamente e que a rubrica de review trata
  como defeito (um teste que não afirma nada, duplicação literal de um
  bloco de lógica)

A saída da varredura e uma tabela, não um veredito. Uma linha para cada
par de tasks que compartilham um arquivo ou uma interface: as duas tasks, o
que uma produz contra o que a outra consome, e o que você encontrou. Uma
linha para cada task: se o texto dela concorda com ele mesmo — os testes que
ela especifica contra o código que ela especifica, os arquivos que ela cria
contra os arquivos que ela depois toca. "A varredura está limpa" sem essas
linhas não é uma varredura que você rodou.

Escreva a tabela no ledger. Rule sobre tudo o que você encontrar antes de a
execução começar — cada achado contra o texto do plano que o exige — e
registre cada ruling no ledger. Se a varredura estiver limpa, prossiga sem
comentário. Rule sobre cada conflito que ela traga — a spec é a autoridade
vinculante, o plano é o argumento dela —, registre a ruling ao lado da
linha, e despache a Task 1. O loop de review continua sendo a rede para os
conflitos que só emergem da implementação.


