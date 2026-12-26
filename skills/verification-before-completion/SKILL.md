---
name: verification-before-completion
description: Use quando estiver prestes a afirmar que o trabalho está concluído, corrigido ou passando, antes de commitar ou criar PRs — exige rodar os comandos de verificação e conferir o output antes de qualquer alegação de sucesso; evidência antes de afirmação (verification, verify before completion, evidence before claims, run testes, run build, before commit, before PR).
---

# Verificação antes da conclusão

## Visão geral

**Princípio central:** Evidência antes de afirmações, sempre.

**Violar a letra desta regra é violar o espírito dela.**

## A lei de ferro

```
SEM ALEGAÇÕES DE CONCLUSÃO SEM EVIDÊNCIA DE VERIFICAÇÃO FRESCA
```

Se você não rodou o comando de verificação nesta mensagem, você não pode afirmar que ele passa.

## A função de portão

```
ANTES de afirmar qualquer status ou expressar satisfação:

1. IDENTIFIQUE: Que comando prova essa alegação?
2. RODE: Execute o comando COMPLETO (fresco, completo)
3. LEIA: a saída inteira, confira o exit code, conte as falhas
4. CONFIRME: a saída confirma a alegação?
   - Se NÃO: declare o status real com evidência
   - Se SIM: declare a alegação COM evidência
5. SÓ ENTÃO: faça a alegação

Pular qualquer passo = mentir, não verificar
```

## Falhas comuns

| Alegação | Exige | Não basta |
|-------|----------|----------------|
| Os testes passam | Saída do comando de teste: 0 falhas | Execução anterior, "deve passar" |
| O linter está limpo | Saída do linter: 0 erros | Checagem parcial, extrapolação |
| O build dá certo | Comando de build: exit 0 | Linter passando, logs parecem bons |
| O bug foi corrigido | Test do sintoma original: passa | Código alterado, suposto corrigido |
| O regression teste funciona | Ciclo red-green verificado | Test passa uma vez |
| O agent concluiu | Diff do VCS mostra as mudanças | O agent reporta "success" |
| Os requisitos foram atendidos | Checklist linha a linha | Tests passando |

## Red flags - PARE

- Usar "deve", "provavelmente", "parece que"
- Expressar satisfação antes de verificar ("Ótimo!", "Perfeito!", "Pronto!", etc.)
- Prestes a commitar/push/PR sem verificação
- Confiar em relatórios de sucesso de agent
- Depender de verificação parcial
- Pensar "já fiz isso uma vez, tá valendo"
- Cansado e querendo descartar o trabalho
- **QUALQUER palavra que sugira sucesso sem ter rodado a verificação**

## Prevenção de rationalizações

| Excusa | Realidade |
|--------|---------|
| "Deve funcionar agora" | RODE a verificação |
| "Estou confiante" | Confiança ≠ evidência |
| "Já fiz isso uma vez, tá valendo" | Sem exceções |
| "O linter passou" | Linter ≠ compilador |
| "O agent disse que deu certo" | Verifique por conta própria |
| "Estou cansado" | Cansaço ≠ desculpa |
| "Verificação parcial basta" | Parcial não prova nada |
| "São palavras diferentes, então a regra não se aplica" | Espírito acima da letra |

## Padrões-chave

**Tests:**
```
CERTO: [Rode o comando de test] [Veja: 34/34 passam] "Todos os tests passam"
ERRADO: "Deve passar agora" / "Parece correto"
```

**Regression testes (TDD Red-Green):**
```
CERTO: Escrever → Rodar (passa) → Reverter a correção → Rodar (DEVE FALHAR) → Restaurar → Rodar (passa)
ERRADO: "Escrevi um regression test" (sem verificação red-green)
```

**Build:**
```
CERTO: [Rode o build] [Veja: exit 0] "O build passa"
ERRADO: "O linter passou" (o linter não verifica compilação)
```

**Requisitos:**
```
CERTO: Reler o plano → Criar checklist → Verificar cada um → Reportar lacunas ou conclusão
ERRADO: "Os tests passam, fase concluída"
```

**Delegação a agents:**
```
CERTO: O agent reporta sucesso → Conferir o diff do VCS → Verificar as mudanças → Reportar o estado real
ERRADO: Confiar no relatório do agent
```

## Quando aplicar

**SEMPRE antes de:**
- QUALQUER variação de alegação de sucesso/conclusão
- QUALQUER expressão de satisfação
- QUALQUER afirmação positiva sobre o estado do trabalho
- Commitar, criar PR, concluir uma tarefa
- Passar para a próxima tarefa
- Delegar a agents

**A regra se aplica a:**
- Frases exatas
- Paráfrases e sinônimos
- Implicações de sucesso
- QUALQUER comunicação sugerindo conclusão/correção


