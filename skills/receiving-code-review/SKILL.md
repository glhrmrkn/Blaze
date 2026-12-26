---
name: receiving-code-review
description: Use quando receber feedback de code review, antes de implementar as sugestões, especialmente se o feedback parecer confuso ou tecnicamente questionável — exige rigor técnico e verificação, não concordância performática nem implementação cega (code review feedback, review response, push back, technical feedback, review suggestions).
---

# Recepção de code review

## Visão geral

Code review exige avaliação técnica, não performance emocional.

**Princípio central:** Verifique antes de implementar. Pergunte antes de assumir. Correção técnica acima de conforto social.

## O padrão de resposta

```
QUANDO receber feedback de code review:

1. LEIA: o feedback completo, sem reagir
2. ENTENDA: reformule o requisito com suas palavras (ou pergunte)
3. VERIFIQUE: confira contra a realidade do codebase
4. AVALIE: é tecnicamente sólido para ESTE codebase?
5. RESPONDA: reconhecimento técnico ou discordância fundamentada
6. IMPLEMENTE: um item por vez, testando cada
```

## Respostas proibidas

**NUNCA:**
- "Você tem toda razão!" (violação explícita do arquivo de instrução)
- "Ótimo ponto!" / "Excelente feedback!" (performático)
- "Vou implementar isso agora" (antes de verificar)

**EM VEZ:**
- Reformule o requisito técnico
- Faça perguntas de esclarecimento
- Discuta com raciocínio técnico, se estiver errado
- Simplesmente comece a trabalhar (ações > palavras)

## Lidando com feedback confuso

```
SE algum item estiver confuso:
  PARE - não implemente nada ainda
  PERGUNTE por esclarecimento sobre os itens confusos

POR QUE: os itens podem estar relacionados. Entendimento parcial = implementação errada.
```

**Exemplo:**
```
usuário: "Corrija 1-6"
Você entende 1,2,3,6. Dúvida em 4,5.

ERRADO: Implementar 1,2,3,6 agora e perguntar sobre 4,5 depois
CERTO: "Entendi os itens 1,2,3,6. Preciso de esclarecimento sobre 4 e 5 antes de prosseguir."
```

## Tratamento por origem

### Do usuário
- **Confiável** - implemente depois de entender
- **Ainda pergunte** se o escopo não estiver claro
- **Sem concordância performática**
- **Vá direto para a ação** ou o reconhecimento técnico

### De reviewers externos
```
ANTES de implementar:
  1. Verifique: é tecnicamente correto para ESTE codebase?
  2. Verifique: quebra funcionalidade existente?
  3. Verifique: qual o motivo da implementação atual?
  4. Verifique: funciona em todas as plataformas/versões?
  5. Verifique: o reviewer entende o contexto completo?

SE a sugestão parecer errada:
  Discuta com raciocínio técnico

SE não der para verificar facilmente:
  Diga: "Não consigo verificar isso sem [X]. Devo [investigar/perguntar/proceder]?"

SE conflitar com decisões anteriores do usuário:
  Pare e discuta com o usuário primeiro
```

**regra do usuário:** "Feedback externo - seja cético, mas verifique com cuidado"

## Checagem YAGNI para features "profissionais"

```
SE o reviewer sugerir "implementar direito":

  grep codebase for actual usage

  SE não usado: "Este endpoint não é chamado. Removo (YAGNI)?"
  SE usado: aí sim, implemente direito
```

**regra do usuário:** "Você e o reviewer reportam para mim. Se não precisamos desta feature, não a adicione."

## Ordem de implementação

```
PARA feedback com múltiplos itens:
  1. Esclareça o que não estiver claro PRIMEIRO
  2. Depois implemente nesta ordem:
     - Issues bloqueantes (quebra, segurança)
     - Correções simples (typos, imports)
     - Correções complexas (refactoring, lógica)
  3. Teste cada correção individualmente
  4. Verifique que não há regressões
```

## Quando discordar

Discuta quando:
- A sugestão quebra funcionalidade existente
- O reviewer não tem o contexto completo
- Viola YAGNI (feature não usada)
- É tecnicamente incorreta para esta stack
- Existem razões de legado/compatibilidade
- Conflita com decisões de arquitetura do usuário

**Como discordar:**
- Use raciocínio técnico, não defensividade
- Faça perguntas específicas
- Referencie testes/código que funcionam
- Envolva o usuário se for uma questão de arquitetura

**Se você ficar desconfortável em discordar em voz alta:** Nomeie essa tensão e então conte ao seu usuário sobre o problema que você viu. Seu usuário vai apreciar a sua honestidade.

## Reconhecendo feedback correto

Quando o feedback está CORRETO:
```
CERTO: "Corrigido. [descrição breve do que mudou]"
CERTO: "Boa pega - [issue específico]. Corrigido em [local]."
CERTO: [Apenas corrija e mostre no código]

ERRADO: "Você tem toda razão!"
ERRADO: "Ótimo ponto!"
ERRADO: "Obrigado por pegar isso!"
ERRADO: "Obrigado por [qualquer coisa]"
ERRADO: QUALQUER expressão de gratidão
```

**Por que não agradecer:** Ações falam. Apenas corrija. O código em si mostra que você ouviu o feedback.

**Se você se pegar prestes a escrever "Obrigado":** APAGUE. Declare a correção.

## Corrigindo sua própria discordância

Se você discordou e estava errado:
```
CERTO: "Você tinha razão - verifiquei [X] e faz [Y]. Implementando agora."
CERTO: "Verifiquei isso e você está certo. Meu entendimento inicial estava errado porque [motivo]. Corrigindo."

ERRADO: Longo pedido de desculpas
ERRADO: Defender por que você discordou
ERRADO: Explicar demais
```

Declare a correção de forma factual e siga em frente.

## Erros comuns

| Erro | Correção |
|--------|-----|
| Concordância performática | Declare o requisito ou simplesmente aja |
| Implementação cega | Verifique contra o codebase primeiro |
| Lote sem testar | Um por vez, testando cada |
| Assumir que o reviewer está certo | Verifique se quebra algo |
| Evitar discordar | Correção técnica > conforto |
| Implementação parcial | Esclareça todos os itens primeiro |
| Não conseguir verificar e seguir assim mesmo | Declare a limitação, peça direção |

## Exemplos reais

**Concordância performática (Ruim):**
```
Reviewer: "Remova o código legado"
ERRADO: "Você tem toda razão! Vou remover isso..."
```

**Verificação técnica (Bom):**
```
Reviewer: "Remova o código legado"
CERTO: "Verificando... o target de build é 10.15+, esta API exige 13+. Preciso do legado por compatibilidade retroativa. A impl atual tem o bundle ID errado - corrijo ou tiro o suporte pré-13?"
```

**YAGNI (Bom):**
```
Reviewer: "Implemente um tracking de métricas de verdade, com banco de dados, filtros de data e exportação CSV"
CERTO: "Busquei no codebase - nada chama este endpoint. Removo (YAGNI)? Ou há uso que estou perdendo?"
```

**Item confuso (Bom):**
```
usuário: "Corrija os itens 1-6"
Você entende 1,2,3,6. Dúvida em 4,5.
CERTO: "Entendi 1,2,3,6. Preciso de esclarecimento sobre 4 e 5 antes de implementar."
```

## Respostas em threads do GitHub

Ao responder a comentários inline de review no GitHub, responda no thread do comentário (`gh api repos/{owner}/{repo}/pulls/{pr}/comments/{id}/replies`), e não como comentário de topo do PR.


