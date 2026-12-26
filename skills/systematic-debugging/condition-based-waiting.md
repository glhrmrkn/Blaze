# Condition-Based Waiting

## Visão geral

Testes flaky frequentemente chutam o tempo com delays arbitrários. Isso cria race conditions em que os testes passam em máquinas rápidas mas falham sob carga ou em CI.

**Princípio central:** Espere pela condição real que importa, não por um palpite sobre quanto tempo ela leva.

## Quando usar

```dot
digraph when_to_use {
    "Test uses setTimeout/sleep?" [shape=diamond];
    "Testing timing behavior?" [shape=diamond];
    "Document WHY timeout needed" [shape=box];
    "Use condition-based waiting" [shape=box];

    "Test uses setTimeout/sleep?" -> "Testing timing behavior?" [label="yes"];
    "Testing timing behavior?" -> "Document WHY timeout needed" [label="yes"];
    "Testing timing behavior?" -> "Use condition-based waiting" [label="no"];
}
```

**Use quando:**
- Os testes têm delays arbitrários (`setTimeout`, `sleep`, `time.sleep()`)
- Os testes são flaky (passam às vezes, falham sob carga)
- Os testes dão timeout quando rodados em paralelo
- Está esperando operações async completarem

**Não use quando:**
- Testando o comportamento de tempo em si (debounce, throttle intervals)
- Sempre documente o PORQUÊ se usar um timeout arbitrário

## Padrão central

```typescript
// ANTES: adivinhando o tempo
await new Promise(r => setTimeout(r, 50));
const result = getResult();
expect(result).toBeDefined();

// DEPOIS: esperando a condição
await waitFor(() => getResult() !== undefined);
const result = getResult();
expect(result).toBeDefined();
```

## Padrões rápidos

| Cenário | Padrão |
|---------|--------|
| Esperar por evento | `waitFor(() => events.find(e => e.type === 'DONE'))` |
| Esperar por estado | `waitFor(() => machine.state === 'ready')` |
| Esperar por contagem | `waitFor(() => items.length >= 5)` |
| Esperar por arquivo | `waitFor(() => fs.existsSync(path))` |
| Condição complexa | `waitFor(() => obj.ready && obj.value > 10)` |

## Implementação

Função genérica de polling:
```typescript
async function waitFor<T>(
  condition: () => T | undefined | null | false,
  description = 'condition',
  timeoutMs = 5000
): Promise<T> {
  const startTime = Date.now();

  while (true) {
    const result = condition();
    if (result) return result;

    if (Date.now() - startTime > timeoutMs) {
      throw new Error(`Timeout waiting for ${description} after ${timeoutMs}ms`);
    }

    await new Promise(r => setTimeout(r, 10)); // Faz polling a cada 10ms
  }
}
```

Veja `condition-based-waiting-example.ts` nesta pasta para a implementação completa com helpers específicos de domínio (`waitForEvent`, `waitForEventCount`, `waitForEventMatch`) de uma sessão de debug real.

## Erros comuns

**Polling rápido demais:** `setTimeout(check, 1)` - desperdiça CPU
**Correção:** Faça polling a cada 10ms

**Sem timeout:** Loop infinito se a condição nunca for satisfeita
**Correção:** Sempre inclua timeout com erro claro

**Dados velhos:** Cache do estado antes do loop
**Correção:** Chame o getter dentro do loop para ter dado fresco

## Quando timeout arbitrário É o correto

```typescript
// A tool ticka a cada 100ms - precisa de 2 ticks para verificar saída parcial
await waitForEvent(manager, 'TOOL_STARTED'); // Primeiro: espera a condição
await new Promise(r => setTimeout(r, 200));   // Depois: espera o comportamento temporizado
// 200ms = 2 ticks com intervalos de 100ms - documentado e justificado
```

**Requisitos:**
1. Primeiro espere a condição disparadora
2. Baseado em tempo conhecido (não em palpite)
3. Comentário explicando o PORQUÊ

## Impacto no mundo real

De uma sessão de debug (2025-10-03):
- 15 testes flaky corrigidos em 3 arquivos
- Taxa de aprovação: 60% → 100%
- Tempo de execução: 40% mais rápido
- Fim das race conditions


