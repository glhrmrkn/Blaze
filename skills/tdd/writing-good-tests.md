# Writing Good Tests

**Carregue esta referência quando:** estiver escrevendo ou alterando testes, adicionando mocks, ou
adicionando métodos de cleanup/helper para testes.

## Visão geral

Um teste existe para pegar uma quebra específica. Dois princípios governam tudo
aqui:

```
1. Todo teste nomeia a quebra que ele pega
2. Todo teste exercita a coisa real
```

TDD estrito produz os dois naturalmente: um teste escrito primeiro e visto
falhar contra código real já provou que ele pode falhar, e só ganha um mock
quando a dependência real se prova lenta ou externa.

## Princípio 1: Nomeie a quebra

Antes de escrever o corpo do teste, responda: **que mudança de produção
deveria fazer este teste falhar — e essa mudança é um bug ou uma decisão?** Um
teste ganha seu lugar ao pegar um branch errado, um efeito colateral faltando,
um argumento errado, um caso de borda ou um contrato quebrado.

**Derive as expectativas de forma independente.** Use literais e fixtures
verificados à mão; testes table-driven com valores `want` literais são a forma
preferida. Uma expectativa calculada pelo código sob teste — ou pelos helpers
dele — passa independente do que esse código faz:

```typescript
// Exemplo ruim: asserção espelho — o mesmo builder calcula os dois lados, sempre passa
const expected = buildSearchQuery({ tag: 'urgent' });
expect(buildSearchQuery({ tag: 'urgent' })).toBe(expected);

// Exemplo bom: literal derivado à mão
expect(buildSearchQuery({ tag: 'urgent' })).toBe('tag:"urgent"');
```

**Sem change detectors.** Se apenas decisões intencionais podem fazer um teste
falhar — o valor de uma constante, a redação exata de uma mensagem, estrutura
privada — ele dispara em refatorações e dorme durante bugs. Teste o comportamento
que depende da decisão: não `expect(MAX_RETRIES).toBe(5)`, mas "uma chamada que
falha é tentada de novo 5 vezes e a 6ª tentativa nunca acontece".

**Comportamento, não texto.** Afirmar que um script, skill ou config contém uma
linha exata prova apenas que a fonte é a fonte. Rode scripts com entradas
controladas e afirme sobre saídas, efeitos colaterais ou códigos de saída.
Documentos que instruem agents são testados pelo comportamento do agent
consumidor (`writing-skills`); prosa para humanos não ganha teste nenhum.

**Seu código, não o framework.** Teste o contrato que o seu código faz nas
fronteiras dele — a rota que você registra, a query que você emite, o payload
que você produz. A mecânica do upstream é teste dos mantenedores dele para
escrever (o clássico: afirmar que o seu router invoca um handler registrado —
isso é teste do framework, não seu). Quando o comportamento do upstream
realmente te surpreendeu, escreva um teste de caracterização estreito que nomeie
a suposição. A mesma fronteira vale dentro do seu código: construtores, getters,
constantes e forwarding trivial só ganham teste quando validam, normalizam,
aplicam default, derivam, impõem ou causam efeitos colaterais — do contrário,
afirme o primeiro resultado visível ao consumidor que depende deles.

### Função de portão

```
ANTES de escrever o corpo do teste:
  Nomeie a mudança de produção que faria este teste falhar.

  Não consegue nomear uma      → redesenhe em torno de um comportamento observável
  "O texto da fonte mudou"    → rode o artefato e afirme sobre seus efeitos
  Só decisões intencionais    → change detector; teste o comportamento
                                 que depende da decisão

  Confirme que o valor esperado foi derivado sem o código sob teste.
  SE ele reaproveita a lógica ou os helpers do código:
    Substitua por um literal ou fixture verificado à mão
```

## Princípio 2: Exercite a coisa real

**O mock não ganha asserção.** Uma asserção sobre mock passa quando o mock está
presente e falha quando ele está ausente — não diz nada sobre o componente.
Afirme o comportamento do componente real; se o que você está checando é o mock,
remova o mock ou apague a asserção.

```typescript
// Exemplo bom: comportamento real
expect(screen.getByRole('navigation')).toBeInTheDocument();

// Exemplo ruim: existência do mock
expect(screen.getByTestId('sidebar-mock')).toBeInTheDocument();
```

**Correção do seu parceiro humano:** "Estamos testando o comportamento de um
mock?"

**Mock no nível certo.** Aprenda todos os efeitos colaterais do método real
antes de substituí-lo; faça o mock da operação lenta ou externa e mantenha real
o que o teste depende. Em dúvida, rode o teste contra a implementação real
primeiro e observe o que realmente precisa acontecer.

```typescript
// Exemplo ruim: o mock engole a escrita de config que a detecção de duplicidade lê
vi.mock('ToolCatalog', () => ({
  discoverAndCacheTools: vi.fn().mockResolvedValue(undefined)
}));

// Exemplo bom: mock só do startup lento do server; a escrita de config continua real
vi.mock('MCPServerManager');
```

**Faça doubles específicos.** Quando argumentos, contagem de chamadas ou ordem
fazem parte do contrato, afirme sobre eles — um fake que aceita qualquer coisa
não verifica nada. Dê a cada branch (sucesso, erro, malformado) seu próprio
fixture ou spy, para que o branch errado não possa satisfazer a expectativa.

**Espelhe os dados reais por completo.** Mock a estrutura completa como ela
existe na realidade — todos os campos documentados — não apenas os que o seu
teste lê. Mocks parciais falham em silêncio quando o código a jusante lê um
campo omitido: o teste passa e a integração quebra.

**Classes de produção carregam só métodos de produção.** Cleanup que só os
testes precisam vive em utilitários de teste, nunca como um `destroy()` na
classe de produção. Pergunte: este método é chamado só de testes? Esta classe
possui o ciclo de vida deste recurso? Respostas erradas → utilitário de teste.

**Prefira componentes reais a mocks complexos.** Quando o setup do mock cresce
além da lógica do teste, os mocks perdem métodos que os componentes reais têm,
ou os testes quebram quando o mock muda, troque por um teste de integração com
componentes reais. **Pergunta do seu parceiro humano:** "Precisamos usar um
mock aqui?"

### Função de portão

```
ANTES de adicionar um mock ou helper de teste:
  Liste os efeitos colaterais do método real; mantenha reais os que o
  teste depende — faça o mock do nível lento/externo abaixo deles.

  Respostas de mock espelham a estrutura real completa.

  Um método que só os testes chamam vive em utilitários de teste, não em produção.

  prestes a afirmar sobre o mock em si?
    Remova o mock ou apague a asserção.
```

## Os testes vão junto com a implementação

O ciclo TDD — teste falhando, implementação mínima, refatoração — é o que
significa "completo". Entregue os testes que o comportamento precisa e só eles:
código trivial e prosa para humanos não ganham nenhum, e um teste escrito para
satisfazer o processo custa manutenção para sempre.

## O mutation check

Antes de terminar, mute mentalmente o código de produção; ao menos um teste
deveria falhar para cada mutação realista:

- Constante ou argumento errado
- Handler de branch errado
- Mudança de estado ou efeito colateral faltando
- Retorno vazio ou default
- Validação faltando para entrada zero, vazia, nil, não autorizada ou malformada

Uma mutação que nada pega marca o comportamento como desprotegido — ou o teste
como tautológico.

## Referência rápida

| Quando você... | Faça |
|---------------|------|
| Escreve qualquer teste | Nomeie a quebra que ele pega — um bug, não uma decisão |
| Constrói um valor esperado | Derive à mão; nunca com o código sob teste |
| Testa um script ou documento | Rode ele / pressione o consumidor; nunca faça grep do texto |
| Recorre a um teste de dependência | Teste o contrato da sua fronteira, não a mecânica documentada deles |
| Quer afirmar sobre um elemento mockado | Teste o componente real, ou remova o mock |
| Está prestes a mockar um método | Aprenda os efeitos colaterais; faça o mock do nível lento/externo |
| Constrói uma resposta de mock | Espelhe a estrutura real por completo |
| Precisa de cleanup que só os testes usam | Ponha em utilitários de teste |
| Vê o setup de mock inchando | Troque por um teste de integração com componentes reais |
| Termina um arquivo de teste | Rode o mutation check |

## Sinais de alerta

- Setup e asserção compartilham o mesmo objeto, garantindo igualdade
- O teste só pode falhar por panic, crash ou seletor faltando
- O teste falha em toda mudança intencional e nunca em quebra acidental
- Valores esperados ficam escondidos atrás de loops, builders ou helpers
- O teste faz grep de texto-fonte, ou afirma que um símbolo removido continua removido
- O teste ainda importaria se apenas o framework restasse
- O teste existe por cobertura, sem checar efeito colateral ou resultado
- Uma asserção checa um teste ID `*-mock`, ou falha se você remover o mock
- Um método é chamado só de arquivos de teste
- O setup do mock é mais de metade do teste, ou você não consegue explicar por que o mock é necessário
- Mockar "só por segurança"


