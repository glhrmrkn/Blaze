# Flowcharts em skills

Parte da skill `blaze:writing-skills` do Blaze.

## Uso de flowcharts

```dot
digraph when_flowchart {
    "Need to show information?" [shape=diamond];
    "Decision where I might go wrong?" [shape=diamond];
    "Use markdown" [shape=box];
    "Small inline flowchart" [shape=box];

    "Need to show information?" -> "Decision where I might go wrong?" [label="yes"];
    "Decision where I might go wrong?" -> "Small inline flowchart" [label="yes"];
    "Decision where I might go wrong?" -> "Use markdown" [label="no"];
}
```

**Use flowcharts SOMENTE para:**
- Pontos de decisão não óbvios
- Loops de processo em que você pode parar cedo demais
- Decisões do tipo "quando usar A vs B"

**Nunca use flowcharts para:**
- Material de referência -> Tabelas, listas
- Exemplos de código -> Blocos markdown
- Instruções lineares -> Listas numeradas
- Labels sem significado semântico (step1, helper2)

Veja `graphviz-conventions.dot` neste diretório para as regras de estilo do graphviz.

**Visualizando para seu parceiro humano:** use o `render-graphs.js` do diretório writing-skills para renderizar os flowcharts de uma skill em SVG, rodando a partir dele:
```bash
node ./render-graphs.js ../some-skill           # Cada diagrama separadamente
node ./render-graphs.js ../some-skill --combine # Todos os diagramas em um SVG
```


