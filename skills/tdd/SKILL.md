---
name: tdd
description: Use quando implementar qualquer feature ou bugfix, antes de escrever o código de implementação. Cobre o ciclo red-green-refactor, a regra de ferro do teste que falha primeiro, e o que separa um teste honesto de um teste decorativo (teste-driven development, TDD, red green refactor, teste que falha primeiro, unit teste, refactor).
---

# Test-Driven Development (TDD)

## Visão geral

Escreva o teste primeiro. Assista ele falhar. Escreva o código mínimo para passar.

**Princípio central:** Se você não assistiu o teste falhar, você não sabe se ele está testando a coisa certa.

**Violar a letra das regras é violar o espírito das regras.**

## Quando usar

**Sempre:**
- Novas features
- Correções de bug
- Refatoração
- Mudanças de comportamento

**Exceções (pergunte ao seu parceiro humano):**
- Protótipos descartáveis
- Código gerado
- Arquivos de configuração

Pensando "pular o TDD só desta vez"? Pare. Isso é racionalização.

## A Regra de Ferro

```
SEM CÓDIGO DE PRODUÇÃO SEM UM TESTE QUE FALHA PRIMEIRO
```

Escreveu o código antes do teste? Apague. Comece de novo.

**Sem exceções:**
- Não guarde como "referência"
- Não "adapte" enquanto escreve os testes
- Não olhe para ele
- Apagar significa apagar

Implemente do zero a partir dos testes. Sem discussão.

## Red-Green-Refactor

```dot
digraph tdd_cycle {
    rankdir=LR;
    red [label="RED\nWrite failing test", shape=box, style=filled, fillcolor="#ffcccc"];
    verify_red [label="Verify fails\ncorrectly", shape=diamond];
    green [label="GREEN\nMinimal code", shape=box, style=filled, fillcolor="#ccffcc"];
    verify_green [label="Verify passes\nAll green", shape=diamond];
    refactor [label="REFACTOR\nClean up", shape=box, style=filled, fillcolor="#ccccff"];
    next [label="Next", shape=ellipse];

    red -> verify_red;
    verify_red -> green [label="yes"];
    verify_red -> red [label="wrong\nfailure"];
    green -> verify_green;
    verify_green -> refactor [label="yes"];
    verify_green -> green [label="no"];
    refactor -> verify_green [label="stay\ngreen"];
    verify_green -> next;
    next -> red;
}
```

### RED - Escreva o teste que falha

Escreva um teste mínimo mostrando o que deveria acontecer.

<Good>
```typescript
test('retries failed operations 3 times', async () => {
  let attempts = 0;
  const operation = () => {
    attempts++;
    if (attempts < 3) throw new Error('fail');
    return 'success';
  };

  const result = await retryOperation(operation);

  expect(result).toBe('success');
  expect(attempts).toBe(3);
});
```
Nome claro, testa comportamento real, uma coisa só
</Good>

<Bad>
```typescript
test('retry works', async () => {
  const mock = jest.fn()
    .mockRejectedValueOnce(new Error())
    .mockRejectedValueOnce(new Error())
    .mockResolvedValueOnce('success');
  await retryOperation(mock);
  expect(mock).toHaveBeenCalledTimes(3);
});
```
Nome vago, testa o mock em vez do código
</Bad>

**Requisitos:**
- Um comportamento
- Nome claro
- Código real (sem mock, a não ser inevitável)

### Verify RED - Assista falhar

**OBRIGATÓRIO. Nunca pule.**

```bash
npm test path/to/test.test.ts
```

Confirme:
- O teste falha (não dá erro)
- A mensagem de falha é a esperada
- Falha porque a feature está faltando (não por typo)

**O teste passou?** Você está testando comportamento que já existe. Corrija o teste.

**O teste deu erro?** Corrija o erro, rode de novo até falhar corretamente.

### GREEN - Código mínimo

Escreva o código mais simples que faz o teste passar.

<Good>
```typescript
async function retryOperation<T>(fn: () => Promise<T>): Promise<T> {
  for (let i = 0; i < 3; i++) {
    try {
      return await fn();
    } catch (e) {
      if (i === 2) throw e;
    }
  }
  throw new Error('unreachable');
}
```
O suficiente para passar
</Good>

<Bad>
```typescript
async function retryOperation<T>(
  fn: () => Promise<T>,
  options?: {
    maxRetries?: number;
    backoff?: 'linear' | 'exponential';
    onRetry?: (attempt: number) => void;
  }
): Promise<T> {
  // YAGNI
}
```
Sobre-engenharia
</Bad>

Não adicione features, não refatore outro código, não "melhore" além do teste.

### Verify GREEN - Assista passar

**OBRIGATÓRIO.**

```bash
npm test path/to/test.test.ts
```

Confirme:
- O teste passa
- Os outros testes ainda passam
- Saída limpa (sem erros, sem warnings)

**O teste falhou?** Corrija o código, não o teste.

**Outros testes falharam?** Corrija agora.

**"Outros testes" significa a suíte do projeto, não apenas o seu arquivo.** Uma
execução verde do teste que você escreveu não é uma suíte verde. Antes de dar a
mudança por concluída, rode o comando de teste do projeto (`pytest` puro,
`npm test`, `cargo test` — o que o repo usar) mesmo que sua tarefa tenha citado
apenas um arquivo de teste. Um limite de escopo na tarefa delimita o entregável,
não a verificação. Qualquer falha que essa execução mostrar — inclusive uma que
você não causou — vai no seu relatório pelo nome; um teste vermelho que você viu
rolar e não mencionou é um relatório falsificado por omissão.

### REFACTOR - Limpeza

Somente depois do green:
- Remova duplicação
- Melhore nomes
- Extraia helpers

Mantenha os testes verdes. Não adicione comportamento.

### Repita

Próximo teste que falha para a próxima feature.

## Bons testes

| Qualidade | Bom | Ruim |
|-----------|------|------|
| **Mínima** | Uma coisa. Tem "and" no nome? Separe. | `test('validates email and domain and whitespace')` |
| **Clara** | O nome descreve o comportamento | `test('test1')` |
| **Mostra a intenção** | Demonstra a API desejada | Obscurece o que o código deveria fazer |

Ao escrever ou alterar qualquer teste, leia [writing-good-testes.md](writing-good-testes.md) para as regras que mantêm os testes honestos:
- Nomeie a mudança de produção que faria o teste falhar — antes de escrevê-lo
- Afirme sobre comportamento real, nunca sobre comportamento de mock
- Mantenha código só de teste em utilitários de teste, fora das classes de produção
- Entenda os efeitos colaterais de uma dependência antes de mocká-la

## Racionalizações comuns

| Desculpa | Realidade |
|----------|-----------|
| "É simples demais para testar" | Código simples quebra. O teste leva 30 segundos. |
| "Eu testo depois" | Testes escritos depois passam na hora — o que não prova nada. Eles podem testar a coisa errada, testar a implementação em vez do comportamento, ou deixar passar o edge case que você esqueceu. Você nunca viu falhar, então nunca provou que ele pega o bug. Test-first força essa falha. |
| "Testes depois alcançam o mesmo objetivo (espírito, não ritual)" | Testes depois respondem "o que isto faz?"; testes antes respondem "o que isto deveria fazer?". Testes escritos depois são enviesados pelo código que você já escreveu — você verifica os casos de que se lembrou, não os que teria descoberto. Cobertura sem prova de que os testes funcionam. |
| "Já testei manualmente" | Teste manual é ad-hoc: sem registro do que você cobriu, sem como rodar de novo quando o código muda, fácil esquecer casos sob pressão. "Funcionou quando eu testei" ≠ cobertura completa. Testes automatizados rodam do mesmo jeito toda vez. |
| "Deletar X horas é desperdício" | Falácia do custo afundado — esse tempo já foi gasto de qualquer jeito. A escolha real: reescrever com TDD (alta confiança) vs. manter e chutar testes depois (baixa confiança, bugs prováveis). Manter código em que você não confia é o desperdício. |
| "Guardo como referência, escrevo os testes primeiro" | Você vai adaptar. Isso é testar depois. Apagar significa apagar. |
| "Preciso explorar primeiro" | Tudo bem. Jogue a exploração fora e comece com TDD. |
| "Teste duro = design confuso" | Ouça o teste. Difícil de testar = difícil de usar. |
| "TDD vai me atrasar" | TDD É o caminho pragmático: pega bugs antes do commit, evita regression, deixa você refatorar sem medo. Atalhos "pragmáticos" significam debug em produção — mais lento, não mais rápido. |
| "Teste manual é mais rápido" | Manual não prova edge case. Você vai testar de novo cada mudança. |
| "O código existente não tem testes" | Você está melhorando. Adicione testes para o código existente. |

## Bandeiras vermelhas - PARE e comece de novo

- Código antes do teste
- Teste depois da implementação
- O teste passa imediatamente
- Não consegue explicar por que o teste falhou
- Testes adicionados "depois"
- Racionalizando "só desta vez"
- "Eu já testei manualmente"
- "Testes depois alcançam o mesmo propósito"
- "É sobre espírito, não ritual"
- "Guardo como referência" ou "adapto o código existente"
- "Já gastei X horas, deletar é desperdício"
- "TDD é dogmático, estou sendo pragmático"
- "Isso é diferente porque..."

**Todas essas coisas significam: apague o código. Comece de novo com TDD.**

## Exemplo: correção de bug

**Bug:** email vazio aceito

**RED**
```typescript
test('rejects empty email', async () => {
  const result = await submitForm({ email: '' });
  expect(result.error).toBe('Email required');
});
```

**Verify RED**
```bash
$ npm test
FAIL: expected 'Email required', got undefined
```

**GREEN**
```typescript
function submitForm(data: FormData) {
  if (!data.email?.trim()) {
    return { error: 'Email required' };
  }
  // ...
}
```

**Verify GREEN**
```bash
$ npm test
PASS
```

**REFACTOR**
Extraia a validação para vários campos, se necessário.

## Checklist de verificação

Antes de marcar o trabalho como concluído:

- [ ] Toda função/método novo tem teste
- [ ] Vi cada teste falhar antes de implementar
- [ ] Cada teste falhou pelo motivo esperado (feature faltando, não typo)
- [ ] Escrevi o código mínimo para passar em cada teste
- [ ] Todos os testes passam
- [ ] Saída limpa (sem erros, sem warnings)
- [ ] Os testes usam código real (mock só se inevitável)
- [ ] Edge cases e erros cobertos

Não conseguiu marcar todas as caixas? Você pulou o TDD. Comece de novo.

## Quando travar

| Problema | Solução |
|----------|---------|
| Não sei como testar | Escreva a API desejada. Escreva a asserção primeiro. Pergunte ao seu parceiro humano. |
| O teste está complicado demais | O design está complicado demais. Simplifique a interface. |
| Preciso mockar tudo | Código acoplado demais. Use injeção de dependência. |
| O setup do teste é enorme | Extraia helpers. Ainda complexo? Simplifique o design. |

## Integração com debug

Achou um bug? Escreva um teste que falha reproduzindo-o. Siga o ciclo TDD. O teste prova o fix e evita regression.

Nunca conserte bug sem teste.

## Regra final

```
Código de produção → existe teste e ele falhou primeiro
Caso contrário → não é TDD
```

Sem exceções sem a permissão do seu parceiro humano.


