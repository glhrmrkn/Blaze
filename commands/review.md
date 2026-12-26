---
description: Revisão de código com veredito real. Use para revisar um diff, uma branch, um PR ou arquivos indicados, seguindo o padrão Blaze de crítica direta e verificável.
---

# Blaze — revisão de código

O texto digitado pelo usuário depois deste comando é o **escopo** (diff, branch, PR, caminho ou "mudanças não commitadas"). Sem escopo, revise as mudanças não commitadas do repositório.

1. Determine o escopo: `git diff`, `git diff <base>...HEAD` ou os caminhos indicados. Se não for repositório git, leia os arquivos citados.
2. Carregue a skill `blaze:requesting-code-review` (se você está pedindo review) ou `receiving-code-review` (se você está aplicando review a um patch de terceiro) e o módulo `review` do `blaze-router`.
3. Verifique, nesta ordem:
   - Correção: o código faz o que o pedido exige? (verificado por leitura e, quando possível, por teste)
   - Bordas: entrada inválida, vazio, concurrency, falha parcial, timeout.
   - Erros: `catch` vazio, erro sem contexto, `any`/`as` escondendo invariante.
   - Segurança: injeção, segredo no código, permissões, `eval`, SQL concatenado, path traversal.
   - Testes: existe teste do comportamento novo? Os testes cobrem as bordas ou só o caminho feliz?
   - Compatibilidade: API/flag/versão usada ainda existe? (pesquisar, não lembrar)
4. Entregue o veredito no formato Blaze: **veredito** (1 linha) + **bloqueios** (ordem de gravidade, com `arquivo:linha`) + **observações** (não bloqueantes) + **como verificar** (comando).
5. Não edite arquivos nesta passagem, a não ser que o usuário peça. Não suavize: "isso não resolve" vale mais que "bom começo".

Severidade: **bloqueio** (corrige antes de merge), **atenção** (funciona, mas quebra em condição real), **nit** (estilo).


