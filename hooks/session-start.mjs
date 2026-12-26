#!/usr/bin/env node
// Blaze — bootstrap de sessão.
//
// Injeta no início da sessão o bloco essencial da doutrina (regra de entrada,
// constituição, prioridade das skills, sinais de alarme) e, se existir, o estado
// de memória do projeto.
//
// Saída: JSON com hookSpecificOutput.additionalContext (evento SessionStart).
// Nunca falha: qualquer erro termina em exit 0 sem stdout, para não quebrar a sessão.

import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const MAX_STATE_CHARS = 4000;

function pluginRoot() {
  const fromEnv = process.env.QODER_PLUGIN_ROOT;
  if (fromEnv && existsSync(fromEnv)) return resolve(fromEnv);
  // fallback: hooks/ -> raiz do plugin
  return resolve(dirname(fileURLToPath(import.meta.url)), '..');
}

function readText(path) {
  try {
    return readFileSync(path, 'utf8');
  } catch {
    return '';
  }
}

// Extrai a seção de nível 2 que começa com o título informado.
function section(markdown, title) {
  const lines = markdown.split(/\r?\n/);
  const start = lines.findIndex((line) => line.startsWith(`## ${title}`));
  if (start === -1) return '';
  const rest = lines.slice(start + 1);
  const end = rest.findIndex((line) => line.startsWith('## '));
  return (end === -1 ? rest : rest.slice(0, end)).join('\n').trim();
}

function skillNames(root) {
  const skillsDir = join(root, 'skills');
  if (!existsSync(skillsDir)) return [];
  try {
    return readdirSync(skillsDir, { withFileTypes: true })
      .filter((entry) => entry.isDirectory())
      .map((entry) => entry.name);
  } catch {
    return [];
  }
}

function buildContext() {
  const root = pluginRoot();
  const corePath = join(root, 'skills', 'blaze-core', 'SKILL.md');
  const core = readText(corePath);
  if (!core) return '';

  const parts = [];

  parts.push(
    '# Blaze ativo\n\n' +
      'O framework Blaze está carregado nesta sessão. Aplique a doutrina abaixo em toda ' +
      'tarefa de desenvolvimento. Carregue a skill `blaze:blaze-core` para a doutrina completa ' +
      '(seções 1 a 10).'
  );

  const rule = section(core, 'Regra');
  const priority = section(core, 'Prioridade das skills');
  const constitution = section(core, '0. Constituição (4 inegociáveis)');
  const alarms = section(core, 'Sinais de alarme');

  if (rule) parts.push(`## Regra\n\n${rule}`);
  if (priority) parts.push(`## Prioridade das skills\n\n${priority}`);
  if (constitution) parts.push(`## 0. Constituição (4 inegociáveis)\n\n${constitution}`);
  if (alarms) parts.push(`## Sinais de alarme\n\n${alarms}`);

  const names = skillNames(root);
  if (names.length) {
    parts.push(`## Skills disponíveis\n\n${names.join(', ')}`);
  }

  const projectDir = process.env.QODER_PROJECT_DIR || process.cwd();
  const statePath = join(projectDir, 'BLAZE', 'STATE.md');
  if (existsSync(statePath)) {
    const state = readText(statePath).trim().slice(0, MAX_STATE_CHARS);
    if (state) {
      parts.push(
        '## Estado do projeto (BLAZE/STATE.md)\n\n' +
          'Leia antes de re-auditar o repositório; o que está aqui já foi feito.\n\n' +
          state
      );
    }
  }

  return parts.join('\n\n');
}

try {
  const context = buildContext();
  if (context) {
    process.stdout.write(
      JSON.stringify({
        hookSpecificOutput: {
          hookEventName: 'SessionStart',
          additionalContext: context,
        },
      })
    );
  }
} catch {
  // bootstrap e melhor-esforço: nunca interrompe a sessão
}
process.exit(0);


