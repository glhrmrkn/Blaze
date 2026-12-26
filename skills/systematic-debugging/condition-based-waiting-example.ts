// Implementação completa das utilidades de espera baseada em condição
// De: melhorias na infraestrutura de testes do Lace (2025-10-03)
// Contexto: corrigiu 15 testes flaky trocando timeouts arbitrários por condições

import type { ThreadManager } from '~/threads/thread-manager';
import type { LaceEvent, LaceEventType } from '~/threads/types';

/**
 * Espera um tipo de evento específico aparecer na thread
 *
 * @param threadManager - O gerenciador de threads a consultar
 * @param threadId - Thread a verificar por eventos
 * @param eventType - Tipo de evento pelo qual esperar
 * @param timeoutMs - Tempo máximo de espera (padrão 5000ms)
 * @returns Promise que resolve no primeiro evento correspondente
 *
 * Exemplo:
 *   await waitForEvent(threadManager, agentThreadId, 'TOOL_RESULT');
 */
export function waitForEvent(
  threadManager: ThreadManager,
  threadId: string,
  eventType: LaceEventType,
  timeoutMs = 5000
): Promise<LaceEvent> {
  return new Promise((resolve, reject) => {
    const startTime = Date.now();

    const check = () => {
      const events = threadManager.getEvents(threadId);
      const event = events.find((e) => e.type === eventType);

      if (event) {
        resolve(event);
      } else if (Date.now() - startTime > timeoutMs) {
        reject(new Error(`Timeout waiting for ${eventType} event after ${timeoutMs}ms`));
      } else {
        setTimeout(check, 10); // Faz polling a cada 10ms por eficiência
      }
    };

    check();
  });
}

/**
 * Espera uma quantidade específica de eventos de um dado tipo
 *
 * @param threadManager - O gerenciador de threads a consultar
 * @param threadId - Thread a verificar por eventos
 * @param eventType - Tipo de evento pelo qual esperar
 * @param count - Número de eventos pelos quais esperar
 * @param timeoutMs - Tempo máximo de espera (padrão 5000ms)
 * @returns Promise que resolve em todos os eventos correspondentes assim que a contagem for atingida
 *
 * Exemplo:
 *   // Espera por 2 eventos AGENT_MESSAGE (resposta inicial + continuação)
 *   await waitForEventCount(threadManager, agentThreadId, 'AGENT_MESSAGE', 2);
 */
export function waitForEventCount(
  threadManager: ThreadManager,
  threadId: string,
  eventType: LaceEventType,
  count: number,
  timeoutMs = 5000
): Promise<LaceEvent[]> {
  return new Promise((resolve, reject) => {
    const startTime = Date.now();

    const check = () => {
      const events = threadManager.getEvents(threadId);
      const matchingEvents = events.filter((e) => e.type === eventType);

      if (matchingEvents.length >= count) {
        resolve(matchingEvents);
      } else if (Date.now() - startTime > timeoutMs) {
        reject(
          new Error(
            `Timeout waiting for ${count} ${eventType} events after ${timeoutMs}ms (got ${matchingEvents.length})`
          )
        );
      } else {
        setTimeout(check, 10);
      }
    };

    check();
  });
}

/**
 * Espera por um evento que combine com um predicado customizado
 * Útil quando você precisa checar os dados do evento, não só o tipo
 *
 * @param threadManager - O gerenciador de threads a consultar
 * @param threadId - Thread a verificar por eventos
 * @param predicate - Função que retorna true quando o evento combina
 * @param description - Descrição legível para mensagens de erro
 * @param timeoutMs - Tempo máximo de espera (padrão 5000ms)
 * @returns Promise que resolve no primeiro evento correspondente
 *
 * Exemplo:
 *   // Espera por TOOL_RESULT com um ID específico
 *   await waitForEventMatch(
 *     threadManager,
 *     agentThreadId,
 *     (e) => e.type === 'TOOL_RESULT' && e.data.id === 'call_123',
 *     'TOOL_RESULT with id=call_123'
 *   );
 */
export function waitForEventMatch(
  threadManager: ThreadManager,
  threadId: string,
  predicate: (event: LaceEvent) => boolean,
  description: string,
  timeoutMs = 5000
): Promise<LaceEvent> {
  return new Promise((resolve, reject) => {
    const startTime = Date.now();

    const check = () => {
      const events = threadManager.getEvents(threadId);
      const event = events.find(predicate);

      if (event) {
        resolve(event);
      } else if (Date.now() - startTime > timeoutMs) {
        reject(new Error(`Timeout waiting for ${description} after ${timeoutMs}ms`));
      } else {
        setTimeout(check, 10);
      }
    };

    check();
  });
}

// Exemplo de uso de uma sessão de debug real:
//
// ANTES (flaky):
// ---------------
// const messagePromise = agent.sendMessage('Execute tools');
// await new Promise(r => setTimeout(r, 300)); // Espera as tools começarem em 300ms
// agent.abort();
// await messagePromise;
// await new Promise(r => setTimeout(r, 50));  // Espera os resultados chegarem em 50ms
// expect(toolResults.length).toBe(2);         // Falha aleatoriamente
//
// DEPOIS (confiável):
// ----------------
// const messagePromise = agent.sendMessage('Execute tools');
// await waitForEventCount(threadManager, threadId, 'TOOL_CALL', 2); // Espera as tools começarem
// agent.abort();
// await messagePromise;
// await waitForEventCount(threadManager, threadId, 'TOOL_RESULT', 2); // Espera os resultados
// expect(toolResults.length).toBe(2); // Sempre passa
//
// Resultado: taxa de aprovação 60% → 100%, execução 40% mais rápida

