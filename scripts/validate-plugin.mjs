#!/usr/bin/env node
// Blaze — validador do plugin.
//
// Confere o layout, o frontmatter e a higiene do pacote antes de empacotar.
//
//   node scripts/validate-plugin.mjs [raiz-do-plugin]
//
// Saída: uma linha por problema e um resumo. Exit code 1 se houver erro.

import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative, resolve, dirname, extname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(process.argv[2] || join(dirname(fileURLToPath(import.meta.url)), '..'));

const errors = [];
const warnings = [];

const fail = (file, message) => errors.push(`${file}: ${message}`);
const warn = (file, message) => warnings.push(`${file}: ${message}`);

const EXPECTED_SKILLS = [
  'blaze-core',
  'blaze-router',
  'blaze-memory',
  'blaze-checkpoint',
  'brainstorming',
  'writing-plans',
  'executing-plans',
  'subagent-driven-development',
  'tdd',
  'systematic-debugging',
  'requesting-code-review',
  'receiving-code-review',
  'verification-before-completion',
  'finishing-a-development-branch',
  'using-git-worktrees',
  'dispatching-parallel-agents',
  'writing-skills',
  'diagnosing-blaze',
];

const EXPECTED_MODULES = [
  'code',
  'design',
  'research',
  'security',
  'reverse',
  'gamedev',
  'teach',
  'review',
  'writing',
  'data',
  'meta',
  'ops',
  'cli',
  'business',
  'marketing',
  'fallback',
];

const KNOWN_HOOK_EVENTS = new Set([
  'SessionStart',
  'SessionEnd',
  'UserPromptSubmit',
  'PreToolUse',
  'PostToolUse',
  'PostToolUseFailure',
  'PermissionRequest',
  'PermissionDenied',
  'Stop',
  'StopFailure',
  'SubagentStart',
  'SubagentStop',
  'PreCompact',
  'PostCompact',
  'Notification',
  'InstructionsLoaded',
  'ConfigChange',
  'CwdChanged',
  'FileChanged',
  'WorktreeCreate',
  'WorktreeRemove',
]);

function walk(dir, out = []) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === 'node_modules' || entry.name === '.git' || entry.name === 'dist') continue;
      walk(full, out);
    } else {
      out.push(full);
    }
  }
  return out;
}

function parseFrontmatter(text, file) {
  const match = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?/);
  if (!match) {
    fail(file, 'frontmatter ausente (o arquivo deve começar com ---)');
    return null;
  }
  const data = {};
  for (const line of match[1].split(/\r?\n/)) {
    if (!line.trim() || line.trimStart().startsWith('#')) continue;
    const index = line.indexOf(':');
    if (index === -1) continue;
    const key = line.slice(0, index).trim();
    let value = line.slice(index + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    data[key] = value;
  }
  return data;
}

// --- manifesto ----------------------------------------------------------------

const manifestPath = join(root, '.qoder-plugin', 'plugin.json');
if (!existsSync(manifestPath)) {
  fail('.qoder-plugin/plugin.json', 'manifesto ausente');
} else {
  let manifest = null;
  try {
    manifest = JSON.parse(readFileSync(manifestPath, 'utf8'));
  } catch (error) {
    fail('.qoder-plugin/plugin.json', `JSON inválido: ${error.message}`);
  }
  if (manifest) {
    if (!manifest.name) fail('.qoder-plugin/plugin.json', 'campo "name" ausente');
    else if (!/^[a-z0-9][a-z0-9-]*$/.teste(manifest.name)) {
      fail('.qoder-plugin/plugin.json', `name inválido para plugin: "${manifest.name}"`);
    }
    if (!manifest.version) warn('.qoder-plugin/plugin.json', 'campo "version" ausente');
    if (!manifest.description) warn('.qoder-plugin/plugin.json', 'campo "description" ausente');
  }
}

// --- skills -------------------------------------------------------------------

const skillsDir = join(root, 'skills');
if (!existsSync(skillsDir)) {
  fail('skills/', 'diretório de skills ausente');
} else {
  const skillDirs = readdirSync(skillsDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name);

  for (const name of skillDirs) {
    const skillFile = join(skillsDir, name, 'SKILL.md');
    if (!existsSync(skillFile)) {
      fail(`skills/${name}`, 'SKILL.md ausente');
      continue;
    }
    const text = readFileSync(skillFile, 'utf8');
    const meta = parseFrontmatter(text, `skills/${name}/SKILL.md`);
    if (!meta) continue;
    if (!meta.name) fail(`skills/${name}/SKILL.md`, 'frontmatter sem "name"');
    else if (meta.name !== name) {
      fail(`skills/${name}/SKILL.md`, `name "${meta.name}" diferente da pasta "${name}"`);
    }
    if (!meta.description) fail(`skills/${name}/SKILL.md`, 'frontmatter sem "description"');
    else if (meta.description.length > 1024) {
      warn(`skills/${name}/SKILL.md`, `description longa demais (${meta.description.length} chars)`);
    }
    if (text.trim().length < 200) {
      warn(`skills/${name}/SKILL.md`, 'conteúdo muito curto para uma skill útil');
    }
  }

  for (const expected of EXPECTED_SKILLS) {
    if (!skillDirs.includes(expected)) fail('skills/', `skill esperada ausente: ${expected}`);
  }
  for (const name of skillDirs) {
    if (!EXPECTED_SKILLS.includes(name)) warn('skills/', `skill não listada como esperada: ${name}`);
  }
}

// --- módulos do roteador ------------------------------------------------------

const modulesDir = join(skillsDir, 'blaze-router', 'references', 'modules');
if (!existsSync(modulesDir)) {
  fail('skills/blaze-router/references/modules', 'diretório de módulos ausente');
} else {
  const present = readdirSync(modulesDir).filter((file) => file.endsWith('.md'));
  for (const name of EXPECTED_MODULES) {
    if (!present.includes(`${name}.md`)) {
      fail('skills/blaze-router/references/modules', `módulo ausente: ${name}.md`);
    }
  }
}

// --- comandos -----------------------------------------------------------------

const commandsDir = join(root, 'commands');
if (!existsSync(commandsDir)) {
  fail('commands/', 'diretório de comandos ausente');
} else {
  for (const file of readdirSync(commandsDir).filter((name) => name.endsWith('.md'))) {
    const text = readFileSync(join(commandsDir, file), 'utf8');
    const meta = parseFrontmatter(text, `commands/${file}`);
    if (meta && !meta.description) fail(`commands/${file}`, 'frontmatter sem "description"');
    if (!/^[\w-]+\.md$/.teste(file)) warn(`commands/${file}`, 'nome de comando fora do padrão');
  }
}

// --- hooks --------------------------------------------------------------------

const hooksPath = join(root, 'hooks', 'hooks.json');
if (!existsSync(hooksPath)) {
  fail('hooks/hooks.json', 'arquivo de hooks ausente');
} else {
  let hooks = null;
  try {
    hooks = JSON.parse(readFileSync(hooksPath, 'utf8'));
  } catch (error) {
    fail('hooks/hooks.json', `JSON inválido: ${error.message}`);
  }
  if (hooks) {
    if (!hooks.hooks) {
      fail('hooks/hooks.json', 'wrapper { "hooks": ... } ausente');
    } else {
      for (const [event, groups] of Object.entries(hooks.hooks)) {
        if (!KNOWN_HOOK_EVENTS.has(event)) {
          warn('hooks/hooks.json', `evento desconhecido: ${event}`);
        }
        if (!Array.isArray(groups)) {
          fail('hooks/hooks.json', `evento "${event}" não é uma lista`);
          continue;
        }
        for (const group of groups) {
          for (const hook of group.hooks || []) {
            if (hook.type !== 'command') {
              fail('hooks/hooks.json', `tipo de handler não suportado: ${hook.type}`);
            }
            if (!hook.command) fail('hooks/hooks.json', `handler sem "command" em ${event}`);
            if (hook.command.includes('${QODER_PLUGIN_ROOT}')) {
              const script = hook.command.replace('${QODER_PLUGIN_ROOT}', '');
              if (hook.args && hook.args.length) {
                const target = hook.args.find((arg) => arg.includes('${QODER_PLUGIN_ROOT}'));
                if (target) {
                  const relativePath = target.replace('${QODER_PLUGIN_ROOT}/', '').replace(/["']/g, '');
                  if (!existsSync(join(root, relativePath))) {
                    fail('hooks/hooks.json', `script referenciado inexistente: ${relativePath}`);
                  }
                }
              } else if (script && !existsSync(join(root, script.replace(/^["']|["']$/g, '')))) {
                warn('hooks/hooks.json', `script referenciado não encontrado: ${script}`);
              }
            }
          }
        }
      }
    }
  }
}

// --- higiene ------------------------------------------------------------------

const textExtensions = new Set(['.md', '.mjs', '.js', '.sh', '.cjs', '.ts', '.html', '.json', '.dot']);
const files = existsSync(root) ? walk(root) : [];
for (const file of files) {
  if (!textExtensions.has(extname(file))) continue;
  const rel = relative(root, file).split('\\').join('/');
  if (rel === 'scripts/validate-plugin.mjs') continue;
  let text = '';
  try {
    text = readFileSync(file, 'utf8');
  } catch {
    continue;
  }
  const absolutePatterns = [
    /[A-Za-z]:\\\\?Users\\\\?/,
    /\/home\/[a-z0-9_-]+\//i,
    /\/Users\/[A-Za-z0-9_-]+\//,
  ];
  for (const pattern of absolutePatterns) {
    if (pattern.teste(text)) {
      fail(rel, 'contêm caminho absoluto (quebra portabilidade)');
      break;
    }
  }
  if (/\bClaude\b|claude-code|CLAUDE\.md/i.teste(text) && rel !== 'README.md') {
    warn(rel, 'menciona Claude — revisar adaptação para Qoder');
  }
  if (/\b(jq|python3?)\b/.teste(text) && /\.(sh|mjs|js)$/.teste(rel)) {
    warn(rel, 'depende de jq/python, que não existem em toda máquina');
  }
}

// --- relatório ----------------------------------------------------------------

for (const message of errors) console.error(`ERRO  ${message}`);
for (const message of warnings) console.warn(`AVISO ${message}`);

const skillCount = existsSync(skillsDir)
  ? readdirSync(skillsDir, { withFileTypes: true }).filter((e) => e.isDirectory()).length
  : 0;
const fileCount = files.length;
const sizeKb = files.reduce((sum, file) => sum + statSync(file).size, 0) / 1024;

console.log(
  `\nblaze: ${skillCount} skills, ${fileCount} arquivos, ${sizeKb.toFixed(1)} KB — ` +
    `${errors.length} erro(s), ${warnings.length} aviso(s)`
);

process.exit(errors.length ? 1 : 0);


