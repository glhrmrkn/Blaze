---
name: writing-skills
description: Use quando criar, editar ou revisar uma skill do Blaze (writing skills, skill authoring, SKILL.md, frontmatter, description, discovery, TDD de skills, bulletproofing, flowcharts, graphviz) e quiser prová-la sob pressão antes de publicar.
---

# Escrevendo Skills

## Visão geral

**Escrever skills É Test-Driven Development aplicado à documentação de processo.**

**Skills pessoais ficam na pasta de skills do runtime** (`~/.qoder/skills/` no Qoder Desktop); skills de plugin ficam em `${QODER_PLUGIN_ROOT}/skills/`. O Qoder Desktop também reconhece `~/.agents/skills/` como alias entre runtimes.

Você escreve casos de teste (cenários de pressão com subagents), assiste falharem (comportamento baseline), escreve a skill (documentação), assiste passarem (agents obedecem) e refatora (fecha brechas).

**Princípio central:** se você não viu um agent falhar sem a skill, você não sabe se a skill ensina a coisa certa.

**FUNDO OBRIGATÓRIO:** você DEVE entender a skill `blaze:tdd` antes de usar esta skill. Ela define o ciclo fundamental RED-GREEN-REFACTOR. Esta skill adapta o TDD à documentação.

**Guia oficial:** para as boas práticas oficiais de autoria de skills da Anthropic, veja `references/anthropic-best-practices.md`. Este documento traz padrões e diretrizes adicionais que complementam a abordagem centrada em TDD desta skill.

## O que é uma skill?

Uma **skill** é um guia de referência sobre técnicas, padrões ou ferramentas comprovadas. Skills ajudam agents futuros a encontrar e aplicar abordagens eficazes.

**Skills SÃO:** técnicas reutilizáveis, padrões, ferramentas, guias de referência

**Skills NÃO SÃO:** narrativas sobre como você resolveu um problema uma vez

## Mapeamento de TDD para skills

| Conceito de TDD | Criação de skill |
|-------------|----------------|
| **Caso de teste** | Cenário de pressão com subagent |
| **Código de produção** | Documento da skill (SKILL.md) |
| **Teste falha (RED)** | Agent viola a regra sem a skill (baseline) |
| **Teste passa (GREEN)** | Agent cumpre a regra com a skill presente |
| **Refactor** | Fecha brechas mantendo o cumprimento |
| **Escrever o teste primeiro** | Roda o cenário baseline ANTES de escrever a skill |
| **Assistir falhar** | Documenta as racionalizações exatas que o agent usa |
| **Código mínimo** | Escreve a skill atacando essas violações específicas |
| **Assistir passar** | Verifica que o agent agora cumpre |
| **Ciclo de refactor** | Acha novas racionalizações -> corrige -> re-verifica |

O processo inteiro de criação de skill segue RED-GREEN-REFACTOR.

## Quando criar uma skill

**Crie quando:**
- A técnica não era obviamente intuitiva para você
- Você vai referenciar isso de novo em vários projetos
- O padrão se aplica de forma ampla (não é específico de um projeto)
- Outros se beneficiariam

**Não crie para:**
- Soluções de uso único
- Práticas padrão bem documentadas em outro lugar
- Convenções específicas do projeto (coloque no seu arquivo de instruções)
- Restrições mecânicas (se dá para impor com regex/validação, automatize — guarde documentação para decisões de julgamento)

## Tipos de skill

### Técnica
Método concreto com passos a seguir (espera baseada em condição, rastreamento de causa raiz)

### Padrão
Jeito de pensar sobre problemas (achatar com flags, testar invariantes)

### Referência
Documentação de API, guias de sintaxe, documentação de ferramentas (docs de office)

## Estrutura de diretórios


```
skills/
  skill-name/
    SKILL.md              # Referência principal (obrigatório)
    supporting-file.*     # Só se for necessário
```

**Namespace plano** - todas as skills em um único namespace pesquisável

**Arquivos separados para:**
1. **Referência pesada** (100+ linhas) - docs de API, sintaxe completa
2. **Ferramentas reutilizáveis** - scripts, utilitários, templates

**Mantenha inline:**
- Princípios e conceitos
- Padrões de código (< 50 linhas)
- Tudo o mais

## Escrevendo o SKILL.md

A `description` de uma skill diz apenas quando usá-la: condições de gatilho e
sintomas, começando com "Use quando...". Nunca resume o workflow da skill,
porque um agent que lê um resumo do workflow segue o resumo em vez de ler a
skill.

Quando você escreve ou muda o frontmatter, o nome ou a description de uma
skill, ou precisa reduzir o tamanho dela, leia
[references/discovery.md](references/discovery.md):
o template do SKILL.md, orientação de description e palavras-chave, naming,
orçamentos de tokens e referência cruzada a outras skills.

## Flowcharts

Quando você adiciona ou muda um flowchart em uma skill, leia
[references/flowcharts.md](references/flowcharts.md) primeiro: quando um
flowchart ganha lugar, as convenções do graphviz e como renderizar um.

## Exemplos de código

**Um exemplo excelente vale mais do que muitos medianos**

Escolha a linguagem mais relevante:
- Técnicas de teste -> TypeScript/JavaScript
- Debug de sistema -> Shell/Python
- Processamento de dados -> Python

**Bom exemplo:**
- Completo e executável
- Bem comentado, explicando o PORQUÊ
- De um cenário real
- Mostra o padrão com clareza
- Pronto para adaptar (não é template genérico)

**Não:**
- Implemente em 5+ linguagens
- Crie templates com buracos para preencher
- Escreva exemplos forçados

Você é bom em portar — um ótimo exemplo basta.

## Organização de arquivos

### Skill autocontida
```
defense-in-depth/
  SKILL.md    # Tudo inline
```
Quando: todo o conteúdo cabe, não precisa de referência pesada

### Skill com ferramenta reutilizável
```
condition-based-waiting/
  SKILL.md    # Visão geral + padrões
  example.ts  # Helpers funcionando, para adaptar
```
Quando: a ferramenta é código reutilizável, não só narrativa

### Skill com referência pesada
```
pptx/
  SKILL.md       # Visão geral + workflows
  pptxgenjs.md   # 600 linhas de referência de API
  ooxml.md       # 500 linhas de estrutura XML
  scripts/       # Ferramentas executáveis
```
Quando: o material de referência é grande demais para ficar inline

Invoque scripts empacotados pelo interpretador na prosa (`bash scripts/tool.sh`, `node scripts/tool.js`), nunca por caminho solto: alguns empacotadores de plugin removem o bit de executável, e um `scripts/tool.sh` solto falha ali com `Permission denied`.

## A Lei de Ferro (igual ao TDD)

```
NENHUMA SKILL SEM UM TESTE QUE FALHA PRIMEIRO
```

Isso vale para skills NOVAS E para EDITS em skills existentes.

Escreveu a skill antes de testar? Apague. Comece de novo.
Editou a skill sem testar? Mesma violação.

**Sem exceções:**
- Não para "adições simples"
- Não para "só adicionar uma seção"
- Não para "atualizações de documentação"
- Não guarde mudanças não testadas como "referência"
- Não "adapte" enquanto roda os testes
- Apagar significa apagar

**FUNDO OBRIGATÓRIO:** a skill `blaze:tdd` explica por que isso importa. Os mesmos princípios valem para documentação.

## Testando todos os tipos de skill

Tipos diferentes de skill precisam de abordagens de teste diferentes:

### Skills que impõem disciplina (regras/requisitos)

**Exemplos:** TDD, verification-before-completion, designing-before-coding

**Teste com:**
- Perguntas acadêmicas: eles entendem as regras?
- Cenários de pressão: eles cumprem sob pressão?
- Múltiplas pressões combinadas: tempo + custo afundado + exaustão
- Identificar racionalizações e adicionar contramedidas explícitas

**Critério de sucesso:** o agent segue a regra sob pressão máxima

### Skills de técnica (guias de como fazer)

**Exemplos:** condition-based-waiting, root-cause-tracing, defensive-programming

**Teste com:**
- Cenários de aplicação: eles aplicam a técnica corretamente?
- Cenários de variação: eles tratam os casos de borda?
- Testes de informação faltante: as instruções têm lacunas?

**Critério de sucesso:** o agent aplica a técnica com sucesso em um cenário novo

### Skills de padrão (modelos mentais)

**Exemplos:** reducing-complexity, conceitos de information-hiding

**Teste com:**
- Cenários de reconhecimento: eles reconhecem quando o padrão se aplica?
- Cenários de aplicação: eles conseguem usar o modelo mental?
- Contraexemplos: eles sabem quando NÃO aplicar?

**Critério de sucesso:** o agent identifica corretamente quando/como aplicar o padrão

### Skills de referência (documentação/APIs)

**Exemplos:** documentação de API, referências de comando, guias de biblioteca

**Teste com:**
- Cenários de recuperação: eles acham a informação certa?
- Cenários de aplicação: eles usam corretamente o que acharam?
- Teste de lacunas: os casos de uso comuns estão cobertos?

**Critério de sucesso:** o agent encontra e aplica corretamente a informação de referência

## Racionalizações comuns para pular o teste

| Desculpa | Realidade |
|--------|---------|
| "A skill é obviamente clara" | Clara para você ≠ clara para outros agents. Teste. |
| "É só uma referência" | Referências podem ter lacunas, seções confusas. Teste a recuperação. |
| "Testar é exagero" | Skills não testadas têm problemas. Sempre. 15 min de teste economizam horas. |
| "Eu testo se aparecerem problemas" | Problema = agents não conseguem usar a skill. Teste ANTES de publicar. |
| "Testar é tedioso demais" | Testar dá menos trabalho do que depurar uma skill ruim em produção. |
| "Tenho confiança que está boa" | Confiança excessiva garante problemas. Teste mesmo assim. |
| "Revisão acadêmica basta" | Ler ≠ usar. Teste cenários de aplicação. |
| "Não tenho tempo para testar" | Publicar skill não testada desperdiça mais tempo consertando depois. |

**Todas essas quer dizer: teste antes de publicar. Sem exceções.**

## Adeque a forma à falha

Antes de escrever a orientação, classifique a falha baseline. A forma que blinda um tipo de falha volta contra outro de forma mensurável.

| Falha baseline | Forma certa | Forma errada |
|---|---|---|
| Pula/viola uma regra sob pressão (sabe o certo, faz assim mesmo) | Proibição + tabela de racionalizações + red flags (veja references/bulletproofing.md) | Orientação suave ("prefira...", "considere...") |
| Cumpre, mas a saída tem a forma errada (prompt inflado, veredito enterrado, spec repetida) | Receita ou contrato positivo: diga o que a saída É — suas partes, em ordem | Lista de proibições ("não repita", "nunca narre") |
| Omite um elemento obrigatório de algo que já produz | Estrutural: campo REQUIRED ou slot no template que ele preenche | Lembretes em prosa perto do template |
| O comportamento deve depender de uma condição | Condicional atrelada a um predicado observável ("se o briefing existir, referencie-o") | Regra incondicional + cláusulas de exceção |

**Por que as proibições pioram problemas de forma:** sob um incentivo concorrente ("deixe o prompt autocontido"), agents negociam com "não faça X". Em testes de wording frente a frente sobre orientação de prompt de dispatch, o braço da proibição produziu claramente mais conteúdo indesejado do que o braço da receita (distribuições totalmente separadas), e piorou em comparação até com o controle sem orientação — micro-teste o seu caso em vez de assumir, mas nunca vá para a proibição por padrão. Uma receita não deixa nada para negociar: a saída bate com a forma declarada ou não bate.

**Regras para qualquer forma que você escolher:**
- **Sem cláusulas de nuance.** "Não faça X a menos que importe" reabre a negociação — anexar uma única cláusula de nuance a uma receita vencedora a degradou de consistente para ruidosa nos mesmos testes de wording. Expresse uma exceção real como condicional própria sobre um predicado observável.
- **Cláusulas de exceção não delimitam.** "Este limite não se aplica a blocos de código" ainda suprime blocos de código. Se parte da saída precisa ficar isenta, reestruture para que a regra não alcance.

## Blindagem contra racionalização

Quando a falha baseline é uma falha de disciplina, leia
[references/bulletproofing.md](references/bulletproofing.md) antes de escrever
a orientação: fechar brechas, a linha entre espírito e letra, a tabela de
racionalizações e a lista de red flags.

## RED-GREEN-REFACTOR para skills

Siga o ciclo de TDD:

### RED: escrever o teste que falha (baseline)

Rode o cenário de pressão com subagent SEM a skill. Documente o comportamento exato:
- Que escolhas ele fez?
- Que racionalizações ele usou (verbatim)?
- Que pressões dispararam violações?

Este é o "assistir o teste falhar" — você precisa ver o que os agents fazem naturalmente antes de escrever a skill.

### GREEN: escrever a skill mínima

Escreva a skill que ataca aquelas racionalizações específicas. Não adicione conteúdo extra para casos hipotéticos.

Rode os mesmos cenários COM a skill. O agent agora deve cumprir.

### REFACTOR: fechar brechas

O agent achou uma racionalização nova? Adicione uma contramedida explícita. Re-teste até ficar blindado.

### Micro-teste o wording antes dos cenários completos

Rodadas completas de cenário de pressão são o portão final, mas são lentas e caras por iteração. Verifique o wording em si primeiro com micro-testes:

1. **Uma amostra de contexto novo por chamada** — uma chamada crua de API, ou um subagent de disparo único se você não tem acesso à API. System prompt = o contexto realista onde a orientação vai viver (a skill inteira ou o template de prompt, não a orientação isolada); mensagem do usuário = uma tarefa que tenta a falha.
2. **Sempre inclua um controle sem orientação.** Se o controle não exibe a falha, não há nada a corrigir — pare, não escreva a orientação.
3. **5+ reps por variante.** Amostra única mente.
4. **Leia manualmente cada match sinalizado.** Dê nota programaticamente se quiser, mas ecos de template e contraexemplos citados se fazem passar por acertos; contagem automática sozinha superestima falha e sucesso.
5. **Variância é uma métrica.** Quando a orientação pega, os reps convergem para a mesma forma. Cinco interpretações diferentes em cinco reps significa que o wording não está bindando — aperte a forma antes de adicionar palavras.

Micro-testes verificam o wording; eles não substituem cenários de pressão para skills de disciplina.

**Metodologia de teste:** veja [references/testing-skills-with-subagents.md](references/testing-skills-with-subagents.md) para a metodologia completa de teste:
- Como escrever cenários de pressão
- Tipos de pressão (tempo, custo afundado, autoridade, exaustão)
- Fechar buracos sistematicamente
- Técnicas de meta-teste

## Anti-padrões

### EVITE — Exemplo narrativo
"Na sessão 2025-10-03, descobrimos que projectDir vazio causava..."
**Por que é ruim:** específico demais, não reutilizável

### EVITE — Diluição multi-linguagem
example-js.js, example-py.py, example-go.go
**Por que é ruim:** qualidade medíocre, custo de manutenção

### EVITE — Código em flowcharts
```dot
step1 [label="import fs"];
step2 [label="read file"];
```
**Por que é ruim:** não dá para copiar e colar, difícil de ler

### EVITE — Labels genéricos
helper1, helper2, step3, pattern4
**Por que é ruim:** labels devem ter significado semântico

## PARE: antes de passar para a próxima skill

**Depois de escrever QUALQUER skill, você DEVE PARAR e completar o processo de publicação.**

**NÃO:**
- Criar várias skills em lote sem testar cada uma
- Passar para a próxima skill antes de a atual estar verificada
- Pular o teste porque "lote é mais eficiente"

**O checklist de publicação abaixo é OBRIGATÓRIO para CADA skill.**

Publicar skills não testadas = publicar código não testado. É violação dos padrões de qualidade.

## Checklist de criação de skill (TDD adaptado)

**IMPORTANTE: crie um item na lista de tarefas do Qoder para CADA item deste checklist.**

**Fase RED - escrever o teste que falha:**
- [ ] Criar cenários de pressão (3+ pressões combinadas para skills de disciplina)
- [ ] Rodar os cenários SEM a skill - documentar o comportamento baseline verbatim
- [ ] Identificar padrões nas racionalizações/falhas

**Fase GREEN - escrever a skill mínima:**
- [ ] `name` usa apenas letras minúsculas, dígitos e hifens (sem hifen no início, no fim ou dobrado), bate com o nome da pasta e tem no máximo 64 caracteres
- [ ] Frontmatter YAML com os campos obrigatórios `name` e `description` (`description` com no máximo 1024 caracteres; veja a [spec](https://agentskills.io/specification))
- [ ] Description começa com "Use quando..." e inclui gatilhos/sintomas específicos
- [ ] Description escrita na terceira pessoa
- [ ] Palavras-chave ao longo do texto para busca (erros, sintomas, ferramentas)
- [ ] Visão geral clara com o princípio central
- [ ] Ataca as falhas baseline específicas identificadas no RED
- [ ] A forma da orientação casa com o tipo de falha (veja "Adeque a forma à falha")
- [ ] Para orientação que molda comportamento: wording micro-testado contra um controle sem orientação (5+ reps, cada match sinalizado lido manualmente) - N/A para skills puramente de referência
- [ ] Código inline OU link para arquivo separado
- [ ] Um exemplo excelente (não multi-linguagem)
- [ ] Rodar os cenários COM a skill - verificar que os agents agora cumprem

**Fase REFACTOR - fechar brechas:**
- [ ] Identificar racionalizações NOVAS vindas do teste
- [ ] Adicionar contramedidas explícitas (se skill de disciplina)
- [ ] Construir a tabela de racionalizações a partir de todas as iterações de teste
- [ ] Criar a lista de red flags
- [ ] Re-testar até ficar blindado

**Checagens de qualidade:**
- [ ] Fluxchart pequeno apenas se a decisão não for óbvia
- [ ] Tabela de referência rápida
- [ ] Seção de erros comuns
- [ ] Nenhuma narrativa em primeira pessoa
- [ ] Arquivos de apoio apenas para ferramentas ou referência pesada

**Publicação:**
- [ ] Fazer commit da skill no git e push para o seu fork (se configurado)
- [ ] Considerar contribuir de volta via PR (se for amplamente útil)

## Fluxo de descoberta

Como agents futuros vão encontrar sua skill:

1. **Encontra o problema** ("os testes estão flaky")
2. **Busca skills** (grep nas descriptions, navega pelas categorias)
3. **Acha a SKILL** (a description bate)
4. **Lê a visão geral** (é relevante?)
5. **Lê os padrões** (tabela de referência rápida)
6. **Carrega o exemplo** (só quando implementando)

**Otimize para esse fluxo** - coloque termos pesquisáveis cedo e com frequência.


