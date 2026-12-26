# Blindando skills contra racionalização

Parte da skill `blaze:writing-skills` do Blaze. Use quando a falha baseline for uma
falha de disciplina: o agent conhece a regra e a pula sob pressão.

## Blindando skills contra racionalização

Skills que impõem disciplina (como TDD) precisam resistir à racionalização. Agents são espertos e vão encontrar brechas quando estão sob pressão.

**Escopo:** este kit é para falhas de disciplina — um agent que conhece a regra e a pula sob pressão. Para saída com a forma errada ou elementos omitidos, a blindagem baseada em proibição volta contra; use as formas em "Adeque a forma à falha" no lugar.

**Nota de psicologia:** entender POR QUE técnicas de persuasão funcionam ajuda você a aplicá-las sistematicamente. Veja persuasion-principles.md neste diretório para a base de pesquisa (Cialdini, 2021; Meincke et al., 2025) sobre os princípios de autoridade, compromisso, escassez, prova social e unidade.

### Feche toda brecha explicitamente

Não apenas declare a regra — proíba atalhos (workarounds) específicos:

<Bad>
```markdown
Escreveu código antes do teste? Apague.
```
</Bad>

<Good>
```markdown
Escreveu código antes do teste? Apague. Comece de novo.

**Sem exceções:**
- Não guarde como "referência"
- Não "adapte" enquanto escreve os testes
- Não olhe para ele
- Apagar significa apagar
```
</Good>

### Enfrente argumentos de "espírito vs letra"

Adicione o princípio fundacional cedo:

```markdown
**Violar a letra das regras é violar o espírito das regras.**
```

Isso corta toda uma classe de racionalizações do tipo "eu estou seguindo o espírito".

### Construa a tabela de racionalizações

Capture as racionalizações do teste baseline (veja [testing-skills-with-subagents.md](testing-skills-with-subagents.md)). Cada desculpa que os agents dão entra na tabela:

```markdown
| Desculpa | Realidade |
|--------|---------|
| "Simples demais para testar" | Código simples quebra. O teste leva 30 segundos. |
| "Eu testo depois" | Testes que passam na hora não provam nada. |
| "Testar depois atinge o mesmo objetivo" | Testar depois = "o que isso faz?" Testar antes = "o que isso deveria fazer?" |
```

### Crie a lista de red flags

Facilite a auto-verificação do agent quando ele racionaliza:

```markdown
## Red Flags - PARE e comece de novo

- Código antes do teste
- "Eu já testei manualmente"
- "Testar depois atinge o mesmo propósito"
- "É sobre o espírito, não sobre o ritual"
- "Isso é diferente porque..."

**Tudo isso significa: apague o código. Comece de novo com TDD.**
```

### Atualize a SDO por sintoma de violação

Acrescente à description: os sintomas de quando você está PRONTO PARA violar a regra:

```yaml
description: use when implementing any feature or bugfix, before writing implementation code
```


