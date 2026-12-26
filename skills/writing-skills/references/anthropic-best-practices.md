# Boas práticas oficiais de autoria de skills

> Aprenda a escrever skills eficazes que os agents consigam descobrir e usar com sucesso.

Boas skills são concisas, bem estruturadas e testadas em uso real. Este guia traz decisões práticas de autoria para ajudar você a escrever skills que os agents descubram e usem de forma eficaz.

Para o contexto conceitual de como as skills funcionam, veja a visão geral de Agent Skills na documentação oficial de skills do harness.

## Princípios centrais

### Concisão é o que importa

A context window (janela de contexto) é um bem público. Sua skill compartilha a context window com tudo o mais que o agent precisa saber, incluindo:

* O system prompt
* O histórico da conversa
* Os metadados das outras skills
* A sua requisição real

Nem todo token da sua skill tem custo imediato. No start, apenas os metadados (name e description) de todas as skills são pré-carregados. Agents leem o SKILL.md só quando a skill se torna relevante, e leem arquivos adicionais só quando necessário. Ainda assim, ser conciso no SKILL.md importa: uma vez que um agent carrega o arquivo, cada token disputa espaço com o histórico da conversa e com o resto do contexto.

**Assumição padrão**: agents já são muito espertos

Só acrescente contexto que os agents ainda não têm. Confronte cada pedaço de informação:

* "O agent realmente precisa desta explicação?"
* "Posso assumir que o agent sabe isto?"
* "Este parágrafo justifica o custo em tokens?"

**Bom exemplo: conciso** (aproximadamente 50 tokens):

````markdown  theme={null}
## Extrair texto de PDF

Use pdfplumber para extrair texto:

```python
import pdfplumber

with pdfplumber.open("file.pdf") as pdf:
    text = pdf.pages[0].extract_text()
```
````

**Exemplo ruim: verboso demais** (aproximadamente 150 tokens):

```markdown  theme={null}
## Extrair texto de PDF

Arquivos PDF (Portable Document Format) são um formato de arquivo comum que
contém texto, imagens e outros conteúdos. Para extrair texto de um PDF, você
vai precisar usar uma biblioteca. Existem muitas bibliotecas disponíveis para
processamento de PDF, mas recomendamos o pdfplumber porque é fácil de usar e
resolve a maioria dos casos bem.
Primeiro, você vai precisar instalá-la usando pip. Depois você pode usar o código abaixo...
```

A versão concisa assume que o agent sabe o que são PDFs e como bibliotecas funcionam.

### Defina graus de liberdade apropriados

Case o nível de especificidade com a fragilidade e a variabilidade da tarefa.

**Alta liberdade** (instruções em texto):

Use quando:

* Múltiplas abordagens são válidas
* As decisões dependem do contexto
* Heurísticas guiam a abordagem

Exemplo:

```markdown  theme={null}
## Processo de code review

1. Análise a estrutura e a organização do código
2. Verifique bugs potenciais ou casos de borda
3. Sugira melhorias de legibilidade e manutenibilidade
4. Confirme a aderência às convenções do projeto
```

**Média liberdade** (pseudocódigo ou scripts com parâmetros):

Use quando:

* Existe um padrão preferido
* Alguma variação é aceitável
* A configuração afeta o comportamento

Exemplo:

````markdown  theme={null}
## Gerar relatório

Use este template e customize conforme necessário:

```python
def generate_report(data, format="markdown", include_charts=True):
    # Process data
    # Generate output in specified format
    # Optionally include visualizations
```
````

**Baixa liberdade** (scripts específicos, poucos ou nenhum parâmetro):

Use quando:

* As operações são frágeis e propensas a erro
* Consistência é crítico
* Uma sequência específica precisa ser seguida

Exemplo:

````markdown  theme={null}
## Migração de banco de dados

Rode exatamente este script:

```bash
python scripts/migrate.py --verify --backup
```

Não modifique o comando nem adicione flags adicionais.
````

**Analogia**: pense no agent como um robô explorando um caminho:

* **Ponte estreita com abismos dos dois lados**: há só um caminho seguro. Forneça guardrails específicos e instruções exatas (baixa liberdade). Exemplo: migrações de banco que precisam rodar em sequência exata.
* **Campo aberto sem perigos**: muitos caminhos levam ao sucesso. Dê a direção geral e confie que o agent encontre a melhor rota (alta liberdade). Exemplo: code reviews em que o contexto determina a melhor abordagem.

### Teste com todos os modelos que você pretende usar

Skills agem como acréscimos aos modelos, então a eficácia depende do modelo subjacente. Teste sua skill com todos os modelos que você pretende usar.

**Considerações de teste por tier de modelo**:

* **Tier rápido e econômico**: a skill dá orientação suficiente?
* **Tier equilibrado**: a skill é clara e eficiente?
* **Tier de raciocínio avançado**: a skill evita explicar demais?

O que funciona perfeitamente no tier avançado pode precisar de mais detalhe no tier rápido. Se você pretende usar sua skill em vários modelos, mire em instruções que funcionem bem com todos eles.

## Estrutura da skill

<Note>
  **YAML Frontmatter**: o frontmatter do SKILL.md exige dois campos:

  * `name` - nome legível da skill (máximo de 64 caracteres)
  * `description` - descrição de uma linha do que a skill faz e quando usá-la (máximo de 1024 caracteres)

  Para o detalhe completo da estrutura da skill, veja a visão geral de Agent Skills na documentação oficial de skills do harness.
</Note>

### Convenções de naming

Use padrões de naming consistentes para facilitar referência e discussão sobre skills. Recomendamos a **forma de gerúndio** (verbo + -ing) para nomes de skill, porque isso descreve claramente a atividade ou capacidade que a skill oferece.

**Bons exemplos de naming (forma de gerúndio)**:

* "Processando PDFs"
* "Analisando planilhas"
* "Gerenciando bancos de dados"
* "Testando código"
* "Escrevendo documentação"

**Alternativas aceitáveis**:

* Frases nominais: "Processamento de PDFs", "Análise de planilhas"
* Orientadas a ação: "Processar PDFs", "Analisar planilhas"

**Evite**:

* Nomes vagos: "Helper", "Utils", "Tools"
* Genéricos demais: "Documents", "Data", "Files"
* Padrões inconsistentes dentro da sua coleção de skills

Naming consistente facilita:

* Referenciar skills em documentação e conversas
* Entender o que uma skill faz de relance
* Organizar e pesquisar em várias skills
* Manter uma biblioteca de skills profissional e coesa

### Escrevendo descriptions eficazes

O campo `description` habilita a descoberta de skills e deve incluir tanto o que a skill faz quanto quando usá-la.

<Warning>
  **Sempre escreva na terceira pessoa**. A description é injetada no system prompt, e ponto de vista inconsistente pode causar problemas de descoberta.

  * **Bom:** "Processa arquivos Excel e gera relatórios"
  * **Evite:** "Eu posso te ajudar a processar arquivos Excel"
  * **Evite:** "Você pode usar isto para processar arquivos Excel"
</Warning>

**Seja específico e inclua termos-chave**. Inclua tanto o que a skill faz quanto gatilhos/contextos específicos para usá-la.

Cada skill tem exatamente um campo description. A description é crítica para a seleção da skill: agents a usam para escolher a skill certa entre mais de 100 skills potencialmente disponíveis. Sua description precisa dar detalhe suficiente para o agent saber quando selecionar esta skill, enquanto o resto do SKILL.md fornece os detalhes de implementação.

Exemplos eficazes:

**Skill de processamento de PDF:**

```yaml  theme={null}
description: Extract text and tables from PDF files, fill forms, merge documents. Use when working with PDF files or when the user mentions PDFs, forms, or document extraction.
```

**Skill de análise de Excel:**

```yaml  theme={null}
description: Analyze Excel spreadsheets, create pivot tables, generate charts. Use when analyzing Excel files, spreadsheets, tabular data, or .xlsx files.
```

**Skill de apoio a commits:**

```yaml  theme={null}
description: Generate descriptive commit messages by analyzing git diffs. Use when the user asks for help writing commit messages or reviewing staged changes.
```

Evite descrições vagas como estas:

```yaml  theme={null}
description: Helps with documents
```

```yaml  theme={null}
description: Processes data
```

```yaml  theme={null}
description: Does stuff with files
```

### Padrões de divulgação progressiva

O SKILL.md serve como visão geral que aponta os agents para materiais detalhados conforme a necessidade, como um sumário em um guia de onboarding. Para uma explicação de como a divulgação progressiva funciona, veja "Como as skills funcionam" na visão geral de Agent Skills.

**Orientação prática:**

* Mantenha o corpo do SKILL.md com menos de 500 linhas para desempenho ideal
* Divida o conteúdo em arquivos separados quando se aproximar desse limite
* Use os padrões abaixo para organizar instruções, código e recursos de forma eficaz

#### Visão geral: do simples ao complexo

Uma skill básica começa com apenas um arquivo SKILL.md contendo metadados e instruções:

*Figura: um único arquivo SKILL.md com frontmatter YAML e corpo em markdown.*

À medida que sua skill cresce, você pode empacotar conteúdo adicional que os agents carregam só quando preciso:

*Figura: empacotando arquivos de referência adicionais como reference.md e forms.md.*

A estrutura completa do diretório de uma skill pode ser assim:

```
pdf/
├── SKILL.md              # Main instructions (loaded when triggered)
├── FORMS.md              # Form-filling guide (loaded as needed)
├── reference.md          # API reference (loaded as needed)
├── examples.md           # Usage examples (loaded as needed)
└── scripts/
    ├── analyze_form.py   # Utility script (executed, not loaded)
    ├── fill_form.py      # Form filling script
    └── validate.py       # Validation script
```

#### Padrão 1: guia de alto nível com referências

````markdown  theme={null}
---
name: PDF Processing
description: Extracts text and tables from PDF files, fills forms, and merges documents. Use when working with PDF files or when the user mentions PDFs, forms, or document extraction.
---

# PDF Processing

## Quick start

Extract text with pdfplumber:
```python
import pdfplumber
with pdfplumber.open("file.pdf") as pdf:
    text = pdf.pages[0].extract_text()
```

## Advanced features

**Form filling**: See [FORMS.md](FORMS.md) for complete guide
**API reference**: See [REFERENCE.md](REFERENCE.md) for all methods
**Examples**: See [EXAMPLES.md](EXAMPLES.md) for common patterns
````

Os agents carregam FORMS.md, REFERENCE.md ou EXAMPLES.md apenas quando necessário.

#### Padrão 2: organização por domínio

Para skills com múltiplos domínios, organize o conteúdo por domínio para evitar carregar contexto irrelevante. Quando o usuário pergunta sobre métricas de vendas, o agent só precisa ler schemas de vendas, não dados de finanças ou marketing. Isso mantém o uso de tokens baixo e o contexto focado.

```
bigquery-skill/
├── SKILL.md (overview and navigation)
└── reference/
    ├── finance.md (revenue, billing metrics)
    ├── sales.md (opportunities, pipeline)
    ├── product.md (API usage, features)
    └── marketing.md (campaigns, attribution)
```

````markdown SKILL.md theme={null}
# BigQuery Data Analysis

## Available datasets

**Finance**: Revenue, ARR, billing → See [reference/finance.md](reference/finance.md)
**Sales**: Opportunities, pipeline, accounts → See [reference/sales.md](reference/sales.md)
**Product**: API usage, features, adoption → See [reference/product.md](reference/product.md)
**Marketing**: Campaigns, attribution, email → See [reference/marketing.md](reference/marketing.md)

## Quick search

Find specific metrics using grep:

```bash
grep -i "revenue" reference/finance.md
grep -i "pipeline" reference/sales.md
grep -i "api usage" reference/product.md
```
````

#### Padrão 3: detalhes condicionais

Mostre o conteúdo básico, ligue ao conteúdo avançado:

```markdown  theme={null}
# DOCX Processing

## Creating documents

Use docx-js for new documents. See [DOCX-JS.md](DOCX-JS.md).

## Editing documents

For simple edits, modify the XML directly.

**For tracked changes**: See [REDLINING.md](REDLINING.md)
**For OOXML details**: See [OOXML.md](OOXML.md)
```

Os agents leem REDLINING.md ou OOXML.md apenas quando o usuário precisa dessas features.

### Evite referências profundamente aninhadas

Agents podem ler arquivos parcialmente quando eles são referenciados por outros arquivos referenciados. Ao encontrar referências aninhadas, um agent pode usar comandos como `head -100` para pré-visualizar o conteúdo em vez de ler os arquivos inteiros, o que resulta em informação incompleta.

**Mantenha as referências a um nível de profundidade a partir do SKILL.md**. Todos os arquivos de referência devem ligar diretamente ao SKILL.md para garantir que os agents leiam arquivos completos quando necessário.

**Exemplo ruim: profundidade demais**:

```markdown  theme={null}
# SKILL.md
See [advanced.md](advanced.md)...

# advanced.md
See [details.md](details.md)...

# details.md
Here's the actual information...
```

**Bom exemplo: um nível de profundidade**:

```markdown  theme={null}
# SKILL.md

**Basic usage**: [instructions in SKILL.md]
**Advanced features**: See [advanced.md](advanced.md)
**API reference**: See [reference.md](reference.md)
**Examples**: See [examples.md](examples.md)
```

### Estruture arquivos de referência longos com sumário

Para arquivos de referência com mais de 100 linhas, inclua um sumário no topo. Isso garante que os agents vejam o escopo completo da informação disponível mesmo quando pré-visualizam com leituras parciais.

**Exemplo**:

```markdown  theme={null}
# API Reference

## Contents
- Authentication and setup
- Core methods (create, read, update, delete)
- Advanced features (batch operations, webhooks)
- Error handling patterns
- Code examples

## Authentication and setup
...

## Core methods
...
```

Assim os agents podem ler o arquivo completo ou pular para seções específicas conforme a necessidade.

Para detalhes de como essa arquitetura baseada em filesystem habilita a divulgação progressiva, veja a seção [Ambiente de execução](#ambiente-de-execução) na seção Avançado abaixo.

## Workflows e loops de feedback

### Use workflows para tarefas complexas

Quebre operações complexas em passos claros e sequenciais. Para workflows particularmente complexos, forneça um checklist que o agent possa copiar para a resposta e marcar conforme avança.

**Exemplo 1: workflow de síntese de pesquisa** (para skills sem código):

````markdown  theme={null}
## Research synthesis workflow

Copy this checklist and track your progress:

```
Research Progress:
- [ ] Step 1: Read all source documents
- [ ] Step 2: Identify key themes
- [ ] Step 3: Cross-reference claims
- [ ] Step 4: Create structured summary
- [ ] Step 5: Verify citations
```

**Step 1: Read all source documents**

Review each document in the `sources/` directory. Note the main arguments and supporting evidence.

**Step 2: Identify key themes**

Look for patterns across sources. What themes appear repeatedly? Where do sources agree or disagree?

**Step 3: Cross-reference claims**

For each major claim, verify it appears in the source material. Note which source supports each point.

**Step 4: Create structured summary**

Organize findings by theme. Include:
- Main claim
- Supporting evidence from sources
- Conflicting viewpoints (if any)

**Step 5: Verify citations**

Check that every claim references the correct source document. If citations are incomplete, return to Step 3.
````

Este exemplo mostra como workflows se aplicam a tarefas de análise que não exigem código. O padrão de checklist funciona para qualquer processo complexo de múltiplos passos.

**Exemplo 2: workflow de preenchimento de formulário PDF** (para skills com código):

````markdown  theme={null}
## PDF form filling workflow

Copy this checklist and check off items as you complete them:

```
Task Progress:
- [ ] Step 1: Analyze the form (run analyze_form.py)
- [ ] Step 2: Create field mapping (edit fields.json)
- [ ] Step 3: Validate mapping (run validate_fields.py)
- [ ] Step 4: Fill the form (run fill_form.py)
- [ ] Step 5: Verify output (run verify_output.py)
```

**Step 1: Analyze the form**

Run: `python scripts/analyze_form.py input.pdf`

This extracts form fields and their locations, saving to `fields.json`.

**Step 2: Create field mapping**

Edit `fields.json` to add values for each field.

**Step 3: Validate mapping**

Run: `python scripts/validate_fields.py fields.json`

Fix any validation errors before continuing.

**Step 4: Fill the form**

Run: `python scripts/fill_form.py input.pdf fields.json output.pdf`

**Step 5: Verify output**

Run: `python scripts/verify_output.py output.pdf`

If verification fails, return to Step 2.
````

Passos claros evitam que agents pulem validações críticas. O checklist ajuda você e o agent a rastrear o progresso em workflows de múltiplos passos.

### Implemente loops de feedback

**Padrão comum**: rodar validador -> corrigir erros -> repetir

Este padrão melhora muito a qualidade da saída.

**Exemplo 1: conformidade com guia de estilo** (para skills sem código):

```markdown  theme={null}
## Content review process

1. Draft your content following the guidelines in STYLE_GUIDE.md
2. Review against the checklist:
   - Check terminology consistency
   - Verify examples follow the standard format
   - Confirm all required sections are present
3. If issues found:
   - Note each issue with specific section reference
   - Revise the content
   - Review the checklist again
4. Only proceed when all requirements are met
5. Finalize and save the document
```

Isto mostra o padrão de loop de validação usando documentos de referência em vez de scripts. O "validador" é STYLE\_GUIDE.md, e o agent faz a checagem lendo e comparando.

**Exemplo 2: processo de edição de documento** (para skills com código):

```markdown  theme={null}
## Document editing process

1. Make your edits to `word/document.xml`
2. **Validate immediately**: `python ooxml/scripts/validate.py unpacked_dir/`
3. If validation fails:
   - Review the error message carefully
   - Fix the issues in the XML
   - Run validation again
4. **Only proceed when validation passes**
5. Rebuild: `python ooxml/scripts/pack.py unpacked_dir/ output.docx`
6. Test the output document
```

O loop de validação pega erros cedo.

## Diretrizes de conteúdo

### Evite informação dependente de tempo

Não inclua informação que vai ficar desatualizada:

**Exemplo ruim: dependente de tempo** (vai ficar errado):

```markdown  theme={null}
If you're doing this before August 2025, use the old API.
After August 2025, use the new API.
```

**Bom exemplo** (usa a seção "padrões antigos"):

```markdown  theme={null}
## Current method

Use the v2 API endpoint: `api.example.com/v2/messages`

## Old patterns

<details>
<summary>Legacy v1 API (deprecated 2025-08)</summary>

The v1 API used: `api.example.com/v1/messages`

This endpoint is no longer supported.
</details>
```

A seção de padrões antigos dá contexto histórico sem poluir o conteúdo principal.

### Use terminologia consistente

Escolha um termo e use em toda a skill:

**Bom - consistente**:

* Sempre "API endpoint"
* Sempre "field"
* Sempre "extract"

**Ruim - inconsistente**:

* Misturar "API endpoint", "URL", "API route", "path"
* Misturar "field", "box", "element", "control"
* Misturar "extract", "pull", "get", "retrieve"

Consistência ajuda os agents a entender e seguir as instruções.

## Padrões comuns

### Padrão de template

Forneça templates para o formato de saída. Case o nível de rigidez às suas necessidades.

**Para requisitos estritos** (como respostas de API ou formatos de dados):

````markdown  theme={null}
## Report structure

ALWAYS use this exact template structure:

```markdown
# [Analysis Title]

## Executive summary
[One-paragraph overview of key findings]

## Key findings
- Finding 1 with supporting data
- Finding 2 with supporting data
- Finding 3 with supporting data

## Recommendations
1. Specific actionable recommendation
2. Specific actionable recommendation
```
````

**Para orientação flexível** (quando adaptação é útil):

````markdown  theme={null}
## Report structure

Here is a sensible default format, but use your best judgment based on the analysis:

```markdown
# [Analysis Title]

## Executive summary
[Overview]

## Key findings
[Adapt sections based on what you discover]

## Recommendations
[Tailor to the specific context]
```

Ajuste as seções conforme o tipo de análise específico.
````

### Padrão de exemplos

Para skills em que a qualidade da saída depende de ver exemplos, forneça pares de entrada/saída exatamente como no prompting normal:

````markdown  theme={null}
## Commit message format

Generate commit messages following these examples:

**Example 1:**
Input: Added user authentication with JWT tokens
Output:
```
feat(auth): implement JWT-based authentication

Add login endpoint and token validation middleware
```

**Example 2:**
Input: Fixed bug where dates displayed incorrectly in reports
Output:
```
fix(reports): correct date formatting in timezone conversion

Use UTC timestamps consistently across report generation
```

**Example 3:**
Input: Updated dependencies and refactored error handling
Output:
```
chore: update dependencies and refactor error handling

- Upgrade lodash to 4.17.21
- Standardize error response format across endpoints
```

Siga este estilo: tipo(escopo): descrição breve, depois explicação detalhada.
````

Exemplos ajudam os agents a entender o estilo e o nível de detalhe desejados melhor do que descrições sozinhas.

### Padrão de workflow condicional

Conduza os agents por pontos de decisão:

```markdown  theme={null}
## Document modification workflow

1. Determine the modification type:

   **Creating new content?** → Follow "Creation workflow" below
   **Editing existing content?** → Follow "Editing workflow" below

2. Creation workflow:
   - Use docx-js library
   - Build document from scratch
   - Export to .docx format

3. Editing workflow:
   - Unpack existing document
   - Modify XML directly
   - Validate after each change
   - Repack when complete
```

<Tip>
  Se os workflows ficarem grandes ou complicados com muitos passos, considere empurrá-los para arquivos separados e dizer ao agent para ler o arquivo adequado com base na tarefa em mãos.
</Tip>

## Avaliação e iteração

### Construa avaliações primeiro

**Crie avaliações ANTES de escrever documentação extensa.** Isso garante que sua skill resolva problemas reais em vez de documentar problemas imaginados.

**Desenvolvimento dirigido por avaliação:**

1. **Identifique lacunas**: rode seu agent em tarefas representativas sem uma skill. Documente falhas específicas ou contexto ausente
2. **Crie avaliações**: construa três cenários que testem essas lacunas
3. **Estabeleça o baseline**: meça o desempenho do agent sem a skill
4. **Escreva instruções mínimas**: crie só o conteúdo suficiente para atacar as lacunas e passar nas avaliações
5. **Itere**: execute as avaliações, compare com o baseline e refine

Essa abordagem garante que você está resolvendo problemas reais em vez de antecipar requisitos que talvez nunca apareçam.

**Estrutura de avaliação:**

```json  theme={null}
{
  "skills": ["pdf-processing"],
  "query": "Extract all text from this PDF file and save it to output.txt",
  "files": ["test-files/document.pdf"],
  "expected_behavior": [
    "Successfully reads the PDF file using an appropriate PDF processing library or command-line tool",
    "Extracts text content from all pages in the document without missing any pages",
    "Saves the extracted text to a file named output.txt in a clear, readable format"
  ]
}
```

<Note>
  Este exemplo demonstra uma avaliação orientada a dados com uma rubrica de teste simples. Não fornecemos hoje uma forma embutida de rodar essas avaliações. Usuários podem criar o próprio sistema de avaliação. As avaliações são sua fonte da verdade para medir a eficácia da skill.
</Note>

### Desenvolva skills iterativamente com o agent

O processo de desenvolvimento de skill mais eficaz envolve o próprio agent. Trabalhe com uma instância ("Agente A") para criar uma skill que será usada por outras instâncias ("Agente B"). O Agente A ajuda a desenhar e refinar as instruções, enquanto o Agente B as testa em tarefas reais. Isso funciona porque os modelos subjacentes entendem tanto como escrever instruções efetivas para agents quanto que informação os agents precisam.

**Criando uma skill nova:**

1. **Complete uma tarefa sem uma skill**: resolva um problema com o Agente A usando prompting normal. Enquanto trabalha, você naturalmente fornece contexto, explica preferências e compartilha conhecimento procedural. Note que informação você repete.

2. **Identifique o padrão reutilizável**: depois de completar a tarefa, identifique o contexto que você forneceu e que seria útil para tarefas futuras parecidas.

   **Exemplo**: se você passou por uma análise de BigQuery, pode ter fornecido nomes de tabelas, definições de campos, regras de filtro (como "sempre excluir contas de teste") e padrões comuns de query.

3. **Peça ao Agente A para criar uma skill**: "Crie uma skill que capture este padrão de análise de BigQuery que acabamos de usar. Inclua os schemas das tabelas, as convenções de naming e a regra sobre filtrar contas de teste."

   <Tip>
     Agents modernos entendem o formato e a estrutura de skill nativamente. Você não precisa de system prompts especiais nem de uma skill "writing skills" para criar skills. Basta pedir ao agent para criar uma skill e ele gera conteúdo de SKILL.md corretamente estruturado, com frontmatter e corpo adequados.
   </Tip>

4. **Revise por concisão**: verifique se o Agente A não adicionou explicações desnecessárias. Pergunte: "Remova a explicação sobre o que win rate significa - o agent já sabe disso."

5. **Melhore a arquitetura de informação**: peça ao Agente A para organizar o conteúdo de forma mais eficaz. Por exemplo: "Organize isto de modo que o schema das tabelas fique em um arquivo de referência separado. Podemos adicionar mais tabelas depois."

6. **Teste em tarefas parecidas**: use a skill com o Agente B (uma instância nova com a skill carregada) em casos de uso relacionados. Observe se o Agente B encontra a informação certa, aplica as regras corretamente e executa a tarefa com sucesso.

7. **Itere com base na observação**: se o Agente B travar ou deixar algo passar, volte ao Agente A com specifics: "Quando o agent usou esta skill, ele esqueceu de filtrar por data do Q4. Devemos adicionar uma seção sobre padrões de filtro por data?"

**Iterando em skills existentes:**

O mesmo padrão hierárquico continua quando você melhora skills. Você alterna entre:

* **Trabalhar com o Agente A** (o especialista que ajuda a refinar a skill)
* **Testar com o Agente B** (o agent usando a skill para fazer trabalho real)
* **Observar o comportamento do Agente B** e trazer insights de volta ao Agente A

1. **Use a skill em workflows reais**: dê ao Agente B (com a skill carregada) tarefas reais, não cenários de teste

2. **Observe o comportamento do Agente B**: note onde ele trava, tem sucesso ou faz escolhas inesperadas

   **Exemplo de observação**: "Quando pedi ao Agente B um relatório regional de vendas, ele escreveu a query mas esqueceu de filtrar as contas de teste, mesmo com a skill mencionando essa regra."

3. **Volte ao Agente A para melhorias**: compartilhe o SKILL.md atual e descreva o que observou. Pergunte: "Notei que o Agente B esqueceu de filtrar contas de teste quando pedi um relatório regional. A skill menciona o filtro, mas talvez não esteja destacado o suficiente?"

4. **Revise as sugestões do Agente A**: o Agente A pode sugerir reorganizar para deixar as regras mais destacadas, usar linguagem mais forte como "MUST filter" em vez de "always filter", ou reestruturar a seção de workflow.

5. **Aplique e teste as mudanças**: atualize a skill com os refinamentos do Agente A, depois teste de novo com o Agente B em pedidos parecidos

6. **Repita com base no uso**: continue o ciclo observar-refinar-testar à medida que novos cenários aparecem. Cada iteração melhora a skill com base no comportamento real do agent, não em suposições.

**Coletando feedback do time:**

1. Compartilhe skills com colegas e observe o uso deles
2. Pergunte: a skill ativa quando esperado? As instruções estão claras? O que falta?
3. Incorpore o feedback para cobrir pontos cegos dos seus próprios padrões de uso

**Por que essa abordagem funciona**: o Agente A entende as necessidades dos agents, você fornece a expertise de domínio, o Agente B revela lacunas no uso real, e o refino iterativo melhora as skills com base em comportamento observado em vez de suposições.

### Observe como os agents navegam nas skills

À medida que itera nas skills, preste atenção em como os agents realmente as usam na prática. Fique de olho em:

* **Caminhos de exploração inesperados**: o agent lê arquivos numa ordem que você não previu? Isso pode indicar que sua estrutura não é tão intuitiva quanto você achava
* **Conexões perdidas**: o agent falha em seguir referências para arquivos importantes? Seus links podem precisar ser mais explícitos ou mais destacados
* **Dependência excessiva de certas seções**: se o agent relê o mesmo arquivo repetidamente, considere se esse conteúdo deveria estar no SKILL.md principal
* **Conteúdo ignorado**: se o agent nunca acessa um arquivo empacotado, ele pode ser desnecessário ou estar mal sinalizado nas instruções principais

Itere com base nessas observações em vez de suposições. O 'name' e a 'description' nos metadados da skill são particularmente críticos. Agents os usam para decidir se disparam a skill diante da tarefa atual. Certifique-se de que eles descrevem claramente o que a skill faz e quando deve ser usada.

## Anti-padrões a evitar

### Evite caminhos no estilo Windows

Sempre use barras forward em caminhos de arquivo, mesmo no Windows:

* **Bom**: `scripts/helper.py`, `reference/guide.md`
* **Evite**: `scripts\helper.py`, `reference\guide.md`

Caminhos no estilo Unix funcionam em todas as plataformas, enquanto caminhos no estilo Windows causam erros em sistemas Unix.

### Evite oferecer muitas opções

Não apresente múltiplas abordagens a não ser que seja necessário:

````markdown  theme={null}
**Bad example: Too many choices** (confusing):
"You can use pypdf, or pdfplumber, or PyMuPDF, or pdf2image, or..."

**Good example: Provide a default** (with escape hatch):
"Use pdfplumber for text extraction:
```python
import pdfplumber
```

For scanned PDFs requiring OCR, use pdf2image with pytesseract instead."
````

## Avançado: skills com código executável

As seções abaixo tratam de skills que incluem scripts executáveis. Se sua skill usa apenas instruções em markdown, pule para o [Checklist de skills eficazes](#checklist-de-skills-eficazes).

### Resolva, não passe a bola

Ao escrever scripts para skills, trate as condições de erro em vez de passar a bola para o agent.

**Bom exemplo: trata erros explicitamente**:

```python  theme={null}
def process_file(path):
    """Process a file, creating it if it doesn't exist."""
    try:
        with open(path) as f:
            return f.read()
    except FileNotFoundError:
        # Create file with default content instead of failing
        print(f"File {path} not found, creating default")
        with open(path, 'w') as f:
            f.write('')
        return ''
    except PermissionError:
        # Provide alternative instead of failing
        print(f"Cannot access {path}, using default")
        return ''
```

**Exemplo ruim: passa a bola para o agent**:

```python  theme={null}
def process_file(path):
    # Just fail and let the agent figure it out
    return open(path).read()
```

Parâmetros de configuração também devem ser justificados e documentados, para evitar "constantes de voodoo" (lei de Ousterhout). Se você não sabe o valor certo, como o agent vai determiná-lo?

**Bom exemplo: auto-documentado**:

```python  theme={null}
# HTTP requests typically complete within 30 seconds
# Longer timeout accounts for slow connections
REQUEST_TIMEOUT = 30

# Three retries balances reliability vs speed
# Most intermittent failures resolve by the second retry
MAX_RETRIES = 3
```

**Exemplo ruim: números mágicos**:

```python  theme={null}
TIMEOUT = 47  # Why 47?
RETRIES = 5   # Why 5?
```

### Forneça scripts utilitários

Mesmo que seu agent pudesse escrever um script, scripts prontos oferecem vantagens:

**Benefícios dos scripts utilitários**:

* Mais confiáveis do que código gerado
* Economizam tokens (não precisa incluir o código no contexto)
* Economizam tempo (não precisa gerar código)
* Garantem consistência entre usos

*Figura: empacotando scripts executáveis junto de arquivos de instrução.*

O diagrama acima mostra como scripts executáveis funcionam junto de arquivos de instrução. O arquivo de instrução (forms.md) referência o script, e o agent pode executá-lo sem carregar o conteúdo dele para o contexto.

**Distinção importante**: deixe claro nas suas instruções se o agent deve:

* **Executar o script** (mais comum): "Rode `analyze_form.py` para extrair os campos"
* **Ler como referência** (para lógica complexa): "Veja `analyze_form.py` para o algoritmo de extração de campos"

Para a maioria dos scripts utilitários, a execução é preferível por ser mais confiável e eficiente. Veja a seção [Ambiente de execução](#ambiente-de-execução) abaixo para detalhes de como a execução de scripts funciona.

**Exemplo**:

````markdown  theme={null}
## Utility scripts

**analyze_form.py**: Extract all form fields from PDF

```bash
python scripts/analyze_form.py input.pdf > fields.json
```

Output format:
```json
{
  "field_name": {"type": "text", "x": 100, "y": 200},
  "signature": {"type": "sig", "x": 150, "y": 500}
}
```

**validate_boxes.py**: Check for overlapping bounding boxes

```bash
python scripts/validate_boxes.py fields.json
# Returns: "OK" or lists conflicts
```

**fill_form.py**: Apply field values to PDF

```bash
python scripts/fill_form.py input.pdf fields.json output.pdf
```
````

### Use análise visual

Quando as entradas podem ser renderizadas como imagens, peça ao agent que as análise:

````markdown  theme={null}
## Form layout analysis

1. Convert PDF to images:
   ```bash
   python scripts/pdf_to_images.py form.pdf
   ```

2. Analyze each page image to identify form fields
3. The agent can see field locations and types visually
````

<Note>
  Neste exemplo, você precisaria escrever o script `pdf_to_images.py`.
</Note>

A capacidade de visão do agent ajuda a entender layouts e estruturas.

### Crie saídas intermediárias verificáveis

Quando agents realizam tarefas complexas e abertas, eles podem errar. O padrão "plano-valida-executa" pega erros cedo, fazendo o agent criar primeiro um plano em formato estruturado e depois validar esse plano com um script antes de executá-lo.

**Exemplo**: imagine pedir ao agent que atualize 50 campos de formulário em um PDF a partir de uma planilha. Sem validação, ele pode referenciar campos inexistentes, criar valores conflitantes, deixar de fora campos obrigatórios ou aplicar atualizações incorretamente.

**Solução**: use o padrão de workflow mostrado acima (preenchimento de formulário PDF), mas adicione um arquivo intermediário `changes.json` que é validado antes de aplicar as mudanças. O workflow passa a: analisar -> **criar arquivo de plano** -> **validar plano** -> executar -> verificar.

**Por que esse padrão funciona**:

* **Pega erros cedo**: a validação encontra problemas antes de as mudanças serem aplicadas
* **Verificável por máquina**: scripts fornecem verificação objetiva
* **Planejamento reversível**: o agent pode iterar no plano sem tocar nos originais
* **Debugging claro**: mensagens de erro apontam para problemas específicos

**Quando usar**: operações em lote, mudanças destrutivas, regras de validação complexas, operações de alto risco.

**Dica de implementação**: faça os scripts de validação verbosos, com mensagens de erro específicas como "Field 'signature\_date' not found. Available fields: customer\_name, order\_total, signature\_date\_signed" para ajudar o agent a corrigir problemas.

### Empacote dependências

Skills rodam no ambiente de execução de código, com limitações específicas de plataforma:

* **Qoder Desktop**: executa scripts com o interpretador disponível no projeto (Node, Python conforme o repo); a instalação de pacotes depende do que já estiver instalado e da permissão de rede concedida
* **API do harness**: não tem acesso à rede nem instalação de pacotes em tempo de execução

Liste os pacotes necessários no seu SKILL.md e verifique se estão disponíveis na documentação de execução de código do Qoder Desktop.

### Ambiente de execução

Skills rodam em um ambiente de execução de código com acesso a filesystem, comandos bash e capacidade de executar código. Para a explicação conceitual dessa arquitetura, veja "A arquitetura das skills" na visão geral de Agent Skills.

**Como isso afeta a sua autoria:**

**Como os agents acessam as skills:**

1. **Metadados pré-carregados**: no start, o name e a description do frontmatter YAML de todas as skills são carregados no system prompt
2. **Arquivos lidos sob demanda**: agents usam suas ferramentas de leitura de arquivo para acessar o SKILL.md e outros arquivos do filesystem quando necessário
3. **Scripts executados com eficiência**: scripts utilitários podem ser executados via bash sem carregar todo o conteúdo para o contexto. Só a saída do script consome tokens
4. **Sem penalidade de contexto por arquivos grandes**: arquivos de referência, dados ou documentação não consomem tokens de contexto até serem realmente lidos

* **Caminhos importam**: agents navegam no diretório da sua skill como um filesystem. Use barras forward (`reference/guide.md`), não backslashes
* **Nomeie arquivos de forma descritiva**: use nomes que indiquem o conteúdo: `form_validation_rules.md`, não `doc2.md`
* **Organize para descoberta**: estruture diretórios por domínio ou feature
  * Bom: `reference/finance.md`, `reference/sales.md`
  * Ruim: `docs/file1.md`, `docs/file2.md`
* **Empacote recursos abrangentes**: inclua docs de API completos, exemplos extensos, datasets grandes; sem penalidade de contexto até serem acessados
* **Prefira scripts para operações determinísticas**: escreva `validate_form.py` em vez de pedir ao agent que gere código de validação
* **Deixe a intenção de execução clara**:
  * "Rode `analyze_form.py` para extrair os campos" (executar)
  * "Veja `analyze_form.py` para o algoritmo de extração" (ler como referência)
* **Teste os padrões de acesso a arquivos**: verifique se o agent consegue navegar na sua estrutura de diretórios testando com pedidos reais

**Exemplo:**

```
bigquery-skill/
├── SKILL.md (overview, points to reference files)
└── reference/
    ├── finance.md (revenue metrics)
    ├── sales.md (pipeline data)
    └── product.md (usage analytics)
```

Quando o usuário pergunta sobre receita, o agent lê o SKILL.md, vê a referência a `reference/finance.md` e invoca bash para ler apenas aquele arquivo. Os arquivos sales.md e product.md permanecem no filesystem, consumindo zero tokens de contexto até serem necessários. Esse modelo baseado em filesystem é o que habilita a divulgação progressiva. Agents podem navegar e carregar seletivamente exatamente o que cada tarefa exige.

Para os detalhes completos da arquitetura técnica, veja "Como as skills funcionam" na visão geral de Agent Skills.

### Referências a ferramentas MCP

Se sua skill usa ferramentas MCP (Model Context Protocol), use sempre nomes de ferramentas totalmente qualificados para evitar erros de "tool not found".

**Formato**: `ServerName:tool_name`

**Exemplo**:

```markdown  theme={null}
Use the BigQuery:bigquery_schema tool to retrieve table schemas.
Use the GitHub:create_issue tool to create issues.
```

Onde:

* `BigQuery` e `GitHub` são nomes de servidores MCP
* `bigquery_schema` e `create_issue` são os nomes das ferramentas dentro desses servidores

Sem o prefixo do servidor, os agents podem falhar em localizar a ferramenta, especialmente quando há múltiplos servidores MCP disponíveis.

### Evite assumir que as ferramentas estão instaladas

Não assuma que pacotes estão disponíveis:

````markdown  theme={null}
**Bad example: Assumes installation**:
"Use the pdf library to process the file."

**Good example: Explicit about dependencies**:
"Install required package: `pip install pypdf`

Then use it:
```python
from pypdf import PdfReader
reader = PdfReader("file.pdf")
```"
````

## Notas técnicas

### Requisitos do frontmatter YAML

O frontmatter do SKILL.md exige os campos `name` (máximo de 64 caracteres) e `description` (máximo de 1024 caracteres). Veja a visão geral de Agent Skills na documentação oficial de skills do harness para o detalhe completo da estrutura.

### Orçamentos de tokens

Mantenha o corpo do SKILL.md com menos de 500 linhas para desempenho ideal. Se o conteúdo ultrapassar isso, divida em arquivos separados usando os padrões de divulgação progressiva descritos antes. Para detalhes de arquitetura, veja "Como as skills funcionam" na visão geral de Agent Skills.

## Checklist de skills eficazes

Antes de compartilhar uma skill, verifique:

### Qualidade central

* [ ] A description é específica e inclui termos-chave
* [ ] A description inclui tanto o que a skill faz quanto quando usá-la
* [ ] O corpo do SKILL.md tem menos de 500 linhas
* [ ] Detalhes adicionais estão em arquivos separados (se necessário)
* [ ] Nenhuma informação dependente de tempo (ou na seção "padrões antigos")
* [ ] Terminologia consistente ao longo de toda a skill
* [ ] Os exemplos são concretos, não abstratos
* [ ] As referências a arquivos têm um nível de profundidade
* [ ] Divulgação progressiva usada de forma apropriada
* [ ] Os workflows têm passos claros

### Código e scripts

* [ ] Os scripts resolvem problemas em vez de passar a bola para o agent
* [ ] O tratamento de erros é explícito e útil
* [ ] Nenhuma "constante de voodoo" (todos os valores justificados)
* [ ] Pacotes necessários listados nas instruções e verificados como disponíveis
* [ ] Os scripts têm documentação clara
* [ ] Nenhum caminho no estilo Windows (todas barras forward)
* [ ] Passos de validação/verificação para operações críticas
* [ ] Loops de feedback incluídos para tarefas críticas de qualidade

### Testes

* [ ] Pelo menos três avaliações criadas
* [ ] Testado com o tier rápido, o equilibrado e o de raciocínio avançado
* [ ] Testado com cenários de uso real
* [ ] Feedback do time incorporado (se aplicável)

## Próximos passos

- **Comece com Agent Skills** - crie sua primeira skill (spec da skill: https://agentskills.io/specification).
- **Use skills no Qoder Desktop** - crie e gerencie skills pela interface do Qoder Desktop ou por `qoder plugins install`.
- **Use skills com a API** - envie e use skills programaticamente.


