# Princípios de persuasão para design de skills

## Visão geral

LLMs respondem aos mesmos princípios de persuasão que humanos. Entender essa psicologia ajuda você a desenhar skills mais eficazes — não para manipular, mas para garantir que práticas críticas sejam seguidas mesmo sob pressão.

**Base de pesquisa:** Meincke et al. (2025) testaram 7 princípios de persuasão com N=28.000 conversas de IA. Técnicas de persuasão mais que dobraram as taxas de adesão (33% -> 72%, p < .001).

## Os sete princípios

### 1. Autoridade
**O que é:** deferência a expertise, credenciais ou fontes oficiais.

**Como funciona em skills:**
- Linguagem imperativa: "VOCÊ DEVE", "Nunca", "Sempre"
- Enquadramento não negociável: "Sem exceções"
- Elimina fadiga de decisão e racionalização

**Quando usar:**
- Skills que impõem disciplina (TDD, requisitos de verificação)
- Práticas críticas de segurança
- Boas práticas já estabelecidas

**Exemplo:**
```markdown
OK Escreveu código antes do teste? Apague. Comece de novo. Sem exceções.
EVITE Considere escrever testes primeiro quando for viável.
```

### 2. Compromisso
**O que é:** consistência com ações, afirmações ou declarações públicas anteriores.

**Como funciona em skills:**
- Exigir anúncios: "Anuncie o uso da skill"
- Forçar escolhas explícitas: "Escolha A, B ou C"
- Usar rastreamento: lista de tarefas para checklists

**Quando usar:**
- Garantir que as skills sejam realmente seguidas
- Processos de múltiplos passos
- Mecanismos de responsabilização

**Exemplo:**
```markdown
OK Ao encontrar uma skill, você DEVE anunciar: "Estou usando [Nome da Skill]"
EVITE Considere deixar seu parceiro humano saber qual skill você está usando.
```

### 3. Escassez
**O que é:** urgência vinda de prazos de tempo ou disponibilidade limitada.

**Como funciona em skills:**
- Requisitos com prazo: "Antes de prosseguir"
- Dependências sequenciais: "Imediatamente após X"
- Previne procrastinação

**Quando usar:**
- Requisitos de verificação imediata
- Workflows sensíveis ao tempo
- Prevenir "eu faço isso depois"

**Exemplo:**
```markdown
OK Depois de concluir uma tarefa, IMEDIATAMENTE peça code review antes de prosseguir.
EVITE Você pode revisar o código quando for conveniente.
```

### 4. Prova social
**O que é:** conformidade com o que os outros fazem ou com o que é considerado normal.

**Como funciona em skills:**
- Padrões universais: "Toda vez", "Sempre"
- Modos de falha: "X sem Y = falha"
- Estabelece normas

**Quando usar:**
- Documentar práticas universais
- Avisar sobre falhas comuns
- Reforçar padrões

**Exemplo:**
```markdown
OK Checklists sem rastreamento de tarefas = passos são pulados. Toda vez.
EVITE Algumas pessoas acham uma lista de tarefas útil para checklists.
```

### 5. Unidade
**O que é:** identidade compartilhada, "nós-ness", pertencimento ao grupo.

**Como funciona em skills:**
- Linguagem colaborativa: "nosso codebase", "somos colegas"
- Objetivos compartilhados: "ambos queremos qualidade"

**Quando usar:**
- Workflows colaborativos
- Estabelecer cultura de time
- Práticas não hierárquicas

**Exemplo:**
```markdown
OK Somos colegas trabalhando juntos. Preciso do seu julgamento técnico honesto.
EVITE Você provavelmente deveria me avisar se eu estiver errado.
```

### 6. Reciprocidade
**O que é:** obrigação de devolver benefícios recebidos.

**Como funciona:**
- Use com parcimônia - pode parecer manipulador
- Raramente necessário em skills

**Quando evitar:**
- Quase sempre (outros princípios são mais eficazes)

### 7. Simpatia
**O que é:** preferência por cooperar com quem gostamos.

**Como funciona:**
- **NÃO USE para obter adesão**
- Conflita com uma cultura de feedback honesto
- Cria bajulação

**Quando evitar:**
- Sempre, na imposição de disciplina

## Combinações de princípios por tipo de skill

| Tipo de skill | Use | Evite |
|------------|-----|-------|
| Que impõe disciplina | Autoridade + Compromisso + Prova social | Simpatia, Reciprocidade |
| Orientação/técnica | Autoridade moderada + Unidade | Autoridade pesada |
| Colaborativa | Unidade + Compromisso | Autoridade, Simpatia |
| Referência | Clareza apenas | Toda persuasão |

## Por que isso funciona: a psicologia

**Regras de linha clara reduzem racionalização:**
- "VOCÊ DEVE" remove fadiga de decisão
- Linguagem absoluta elimina perguntas do tipo "isso é uma exceção?"
- Contramedidas explícitas contra racionalização fecham brechas específicas

**Intenções de implementação criam comportamento automático:**
- Gatilhos claros + ações obrigatórias = execução automática
- "Quando X, faça Y" é mais eficaz do que "em geral faça Y"
- Reduz carga cognitiva sobre a adesão

**LLMs são parahumanos:**
- Treinados em texto humano contendo esses padrões
- Linguagem de autoridade precede a adesão nos dados de treino
- Sequências de compromisso (afirmação -> ação) são frequentemente modeladas
- Padrões de prova social (todo mundo faz X) estabelecem normas

## Uso ético

**Legítimo:**
- Garantir que práticas críticas sejam seguidas
- Criar documentação eficaz
- Prevenir falhas previsíveis

**Ilegítimo:**
- Manipular para ganho pessoal
- Criar urgência falsa
- Adesão baseada em culpa

**O teste:** esta técnica serviria aos interesses genuínos do usuário se ele a entendesse por completo?

## Citações de pesquisa

**Cialdini, R. B. (2021).** *Influence: The Psychology of Persuasion (New and Expanded).* Harper Business.
- Sete princípios de persuasão
- Base empírica para a pesquisa em influência

**Meincke, L., Shapiro, D., Duckworth, A. L., Mollick, E., Mollick, L., & Cialdini, R. (2025).** Call Me A Jerk: Persuading AI to Comply with Objectionable Requests. University of Pennsylvania.
- Testou 7 princípios com N=28.000 conversas de LLM
- A adesão aumentou de 33% -> 72% com técnicas de persuasão
- Autoridade, compromisso e escassez foram os mais eficazes
- Valida o modelo parahumano do comportamento de LLM

## Referência rápida

Ao desenhar uma skill, pergunte:

1. **Que tipo é ela?** (disciplina vs. orientação vs. referência)
2. **Que comportamento estou tentando mudar?**
3. **Qual(is) princípio(s) se aplicam?** (normalmente autoridade + compromisso para disciplina)
4. **Estou combinando coisas demais?** (não use os sete)
5. **Isso é ético?** (serve aos interesses genuínos do usuário?)


