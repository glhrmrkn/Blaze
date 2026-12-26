---
name: systematic-debugging
description: Use ao encontrar qualquer bug, falha de teste ou comportamento inesperado, antes de propor correções. Cobre as quatro fases (causa raiz, análise de padrão, hipótese, implementação), rastreamento de causa raiz, defesa em profundidade e espera baseada em condição (systematic debugging, root cause, causa raiz, bug fix, teste failure, debugging, flaky teste, race condition).
---

# Systematic Debugging

## Visão geral

**Princípio central:** SEMPRE encontre a causa raiz antes de tentar corrigir. Corrigir sintoma é fracasso.

**Violar a letra deste processo é violar o espírito do debug.**

## A Regra de Ferro

```
SEM CORREÇÃO SEM INVESTIGAÇÃO DE CAUSA RAIZ PRIMEIRO
```

Se você não concluiu a Fase 1, você não pode propor correções.

## Quando usar

Use para QUALQUER problema técnico:
- Falhas de teste
- Bugs em produção
- Comportamento inesperado
- Problemas de performance
- Falhas de build
- Problemas de integração

**Use isto ESPECIFICAMENTE quando:**
- Sob pressão de tempo (emergências tornam adivinhar tentador)
- "Uma correção rápida" parece óbvia
- Você já tentou várias correções
- A correção anterior não funcionou
- Você não entende completamente o problema

**Não pule quando:**
- O problema parece simples (bugs simples também têm causa raiz)
- Você está com pressa (a corrida garante retrabalho)
- O gerente quer isso resolvido AGORA (sistemático é mais rápido que chutar)

## As Quatro Fases

Você DEVE concluir cada fase antes de passar para a próxima.

### Fase 1: Investigação da Causa Raiz

**ANTES de tentar QUALQUER correção:**

1. **Leia as mensagens de erro com atenção**
   - Não passe por cima de erros ou warnings
   - Elas frequentemente contêm a solução exata
   - Leia os stack traces por completo
   - Anote números de linha, caminhos de arquivo, códigos de erro

2. **Reproduza de forma consistente**
   - Você consegue disparar isso de forma confiável?
   - Quais são os passos exatos?
   - Acontece toda vez?
   - Se não é reproduzível → colete mais dados, não adivinhe

3. **Verifique as mudanças recentes**
   - O que mudou que poderia causar isso?
   - Git diff, commits recentes
   - Dependências novas, mudanças de config
   - Diferenças de ambiente

4. **Colete evidências em sistemas de múltiplos componentes**

   **QUANDO o sistema tem múltiplos componentes (CI → build → signing, API → service → database):**

   **ANTES de propor correções, adicione instrumentação de diagnóstico:**
   ```
   Para CADA fronteira de componente:
     - Logue que dados entram no componente
     - Logue que dados saem do componente
     - Verifique a propagação de ambiente/config
     - Confira o estado em cada camada

   Rode uma vez para coletar evidências mostrando ONDE quebra
   ENTÃO análise as evidências para identificar o componente que falha
   ENTÃO investigue esse componente específico
   ```

   **Exemplo (sistema de múltiplas camadas):**
   ```bash
   # Camada 1: Workflow
   echo "=== Secrets available in workflow: ==="
   echo "IDENTITY: $([ -n "${IDENTITY:-}" ] && echo SET || echo UNSET)"

   # Camada 2: Script de build
   echo "=== Env vars in build script: ==="
   printenv IDENTITY >/dev/null 2>&1 && echo "IDENTITY in environment" || echo "IDENTITY not in environment"

   # Camada 3: Script de assinatura
   echo "=== Keychain state: ==="
   security list-keychains
   security find-identity -v

   # Camada 4: Assinatura real
   codesign --sign "$IDENTITY" --verbose=4 "$APP"
   ```

   **Isso revela:** qual camada falha (secrets → workflow ✓, workflow → build ✗)

5. **Rastreie o fluxo de dados**

   **QUANDO o erro está profundo na call stack:**

   Veja `root-cause-tracing.md` nesta pasta para a técnica completa de rastreamento para trás.

   **Versão rápida:**
   - De onde vem o valor ruim?
   - O que chamou isso com o valor ruim?
   - Continue rastreando para cima até achar a origem
   - Corrija na origem, não no sintoma

### Fase 2: Análise de Padrão

**Ache o padrão antes de corrigir:**

1. **Encontre exemplos funcionando**
   - Localize código parecido funcionando no mesmo codebase
   - O que funciona que é parecido com o que está quebrado?

2. **Compare com referências**
   - Se está implementando um padrão, leia a implementação de referência COMPLETAMENTE
   - Não passe os olhos — leia cada linha
   - Entenda o padrão por completo antes de aplicar

3. **Identifique as diferenças**
   - O que há de diferente entre o que funciona e o que está quebrado?
   - Liste toda diferença, por menor que seja
   - Não assuma "isso não pode acontecer"

4. **Entenda as dependências**
   - De que outros componentes isso depende?
   - Quais settings, config, ambiente?
   - Que premissas ele faz?

### Fase 3: Hipótese e Teste

**Método científico:**

1. **Formule UMA hipótese**
   - Declare claramente: "Eu acho que X é a causa raiz porque Y"
   - Escreva isso
   - Seja específico, não vago

2. **Teste minimamente**
   - Faça a MENOR mudança possível para testar a hipótese
   - Uma variável por vez
   - Não corrija várias coisas ao mesmo tempo

3. **Verifique antes de continuar**
   - Funcionou? Sim → Fase 4
   - Não funcionou? Formule uma NOVA hipótese
   - NÃO empilhe mais correções por cima

4. **Quando você não sabe**
   - Diga "eu não entendo X"
   - Não finja saber
   - Peça ajuda
   - Pesquise mais

### Fase 4: Implementação

**Corrija a causa raiz, não o sintoma:**

1. **Crie um caso de teste que falha**
   - A reprodução mais simples possível
   - Teste automatizado, se possível
   - Script de teste avulso, se não houver framework
   - DEVE existir antes da correção
   - Use a skill `blaze:tdd` do Blaze para escrever testes falhando corretamente

2. **Implemente UMA correção**
   - Enderece a causa raiz identificada
   - UMA mudança por vez
   - Sem melhorias "já que estou aqui"
   - Sem refatoração empacotada

3. **Verifique a correção**
   - O teste passa agora?
   - Nenhum outro teste quebrou?
   - O problema foi realmente resolvido?
   - Use a skill `blaze:verification-before-completion` antes de declarar sucesso

4. **Se a correção não funcionar**
   - PARE
   - Conte: quantas correções você já tentou?
   - Se < 3: volte à Fase 1, reanalise com a informação nova
   - **Se ≥ 3: PARE e questione a arquitetura (passo 5 abaixo)**
   - NÃO tente a correção nº 4 sem discussão de arquitetura

5. **Se 3+ correções falharam: Questione a Arquitetura**

   **Padrão indicando problema de arquitetura:**
   - Cada correção revela um novo estado compartilhado/coupling/problema em lugar diferente
   - As correções exigem "refatoração massiva" para implementar
   - Cada correção cria novos sintomas em outros lugares

   **PARE e questione os fundamentos:**
   - Esse padrão é fundamentalmente sólido?
   - Estamos "seguindo com ele por pura inércia"?
   - Devemos refatorar a arquitetura vs. continuar corrigindo sintomas?

   **Discuta com seu parceiro humano antes de tentar mais correções**

   Isso NÃO é uma hipótese que falhou — é uma arquitetura errada.

## Bandeiras vermelhas - PARE e siga o processo

Se você se pega pensando:
- "Correção rápida por enquanto, investigo depois"
- "Só vou mudar X e ver se funciona"
- "Adicionar várias mudanças, rodar os testes"
- "Pular o teste, eu verifico manualmente"
- "Provavelmente é X, deixa eu corrigir isso"
- "Eu não entendo completamente, mas isso pode funcionar"
- "O padrão diz X, mas eu vou adaptar diferente"
- "Aqui estão os problemas principais: [lista correções sem investigação]"
- Propondo soluções antes de rastrear o fluxo de dados
- **"Mais uma tentativa de correção" (quando já tentou 2+)**
- **Cada correção revela um problema novo em lugar diferente**

**TODAS essas coisas significam: PARE. Volte à Fase 1.**

**Se 3+ correções falharam:** Questione a arquitetura (veja Fase 4, passo 5)

## Sinais do seu parceiro humano de que você está errando

**Fique atento a estes redirecionamentos:**
- "Isso não está acontecendo?" - Você assumiu sem verificar
- "Vai nos mostrar...?" - Você deveria ter coletado evidências
- "Pare de adivinhar" - Você está propondo correções sem entender
- "Pense muito nisso" - Questione os fundamentos, não só os sintomas
- "Estamos travados?" (frustrado) - Sua abordagem não está funcionando

**Quando você vê estes:** PARE. Volte à Fase 1.

## Racionalizações comuns

| Desculpa | Realidade |
|----------|-----------|
| "O problema é simples, não preciso de processo" | Problemas simples também têm causa raiz. O processo é rápido para bugs simples. |
| "Emergência, sem tempo para processo" | Debug sistemático é MAIS RÁPIDO que chutar e errar. |
| "Vou tentar isso primeiro, depois investigo" | A primeira correção define o padrão. Faça certo desde o início. |
| "Vou escrever o teste depois de confirmar que a correção funciona" | Correções não testadas não se sustentam. Teste primeiro prova. |
| "Várias correções de uma vez economiza tempo" | Não dá para isolar o que funcionou. Causa bugs novos. |
| "A referência é longa demais, vou adaptar o padrão" | Compreensão parcial garante bugs. Leia por completo. |
| "Eu vejo o problema, deixa eu corrigir" | Ver sintoma ≠ entender a causa raiz. |
| "Mais uma tentativa de correção" (depois de 2+ falhas) | 3+ falhas = problema de arquitetura. Questione o padrão, não corrija de novo. |

## Referência rápida

| Fase | Atividades-chave | Critério de sucesso |
|-------|------------------|---------------------|
| **1. Causa raiz** | Ler erros, reproduzir, verificar mudanças, coletar evidências | Entender O QUÊ e POR QUÊ |
| **2. Padrão** | Encontrar exemplos funcionando, comparar | Identificar as diferenças |
| **3. Hipótese** | Formular a teoria, testar minimamente | Hipótese confirmada ou nova |
| **4. Implementação** | Criar teste, corrigir, verificar | Bug resolvido, testes passando |

## Quando o processo revela "Sem Causa Raiz"

Se a investigação sistemática revelar que o problema é realmente de ambiente,
dependente de tempo, ou externo:

1. Você concluiu o processo
2. Documente o que você investigou
3. Implemente o tratamento apropriado (retry, timeout, mensagem de erro)
4. Adicione monitoramento/logging para a investigação futura

**Mas:** 95% dos casos de "sem causa raiz" são investigação incompleta.

## Técnicas de apoio

Estas técnicas fazem parte do systematic debugging e estão nesta pasta:

- **`root-cause-tracing.md`** - Rastreie bugs para trás pela call stack até achar o gatilho original
- **`defense-in-depth.md`** - Adicione validação em múltiplas camadas depois de achar a causa raiz
- **`condition-based-waiting.md`** - Substitua timeouts arbitrários por polling de condição


