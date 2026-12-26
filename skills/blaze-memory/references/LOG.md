# BLAZE/LOG.md — modelo

> Append-only. Uma linha por ação relevante. Rotação em ~30KB (manter a cauda, arquivar o resto).

- 2026-01-01T00:00:00.000Z [write] caminho/do/arquivo
- 2026-01-01T00:00:01.000Z [edit] caminho/do/arquivo (seção)
- 2026-01-01T00:00:02.000Z [bash] npm teste


