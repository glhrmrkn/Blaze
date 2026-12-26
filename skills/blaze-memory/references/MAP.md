# BLAZE/MAP.md — modelo

> Mapa de decisão, não lista de arquivos. A estrutura do repo é obtida por Grep/Glob. Aqui fica o que a busca estrutural não vê: semântica de comandos, convenções do time, decisões de arquitetura.

## Convenções de caminho
- `src/` → <significado>
- `tests/` → <significado>

## Comandos do projeto
- `<comando>` → <o que faz>

## Como responder "onde fica X"
1. Símbolo ou código → busca estrutural (Grep/Glob) com o termo exato.
2. Comando → consultar "Comandos do projeto" acima.
3. Decisão ou arquitetura → ler `STATE.md` + `blaze-core`.

## Impressão digital (staleness)
Cada entrada abaixo tem `sha` do arquivo (ou `mtime`). Se igual → responder daqui; se mudou → re-auditar só aquela entrada.

| Conceito | Arquivo-chave | SHA / mtime |
|---|---|---|
| <conceito> | `<arquivo>` | <hash> |


