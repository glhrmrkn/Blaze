#!/usr/bin/env node

/**
 * Renderiza os diagramas graphviz de um SKILL.md de skill para arquivos SVG.
 *
 * Uso:
 *   ./render-graphs.js <diretório-da-skill>           # Renderiza cada diagrama separadamente
 *   ./render-graphs.js <diretório-da-skill> --combine # Combina todos em um único diagrama
 *
 * Extrai todos os blocos ```dot do SKILL.md e renderiza para SVG.
 * Útil para ajudar seu parceiro humano a visualizar os fluxos do processo.
 *
 * Requer: graphviz (dot) instalado no sistema
 */

import * as fs from 'fs';
import * as path from 'path';
import { execFileSync } from 'child_process';

function extractDotBlocks(markdown) {
  const blocks = [];
  const regex = /```dot\r?\n([\s\S]*?)```/g;
  let match;

  while ((match = regex.exec(markdown)) !== null) {
    const content = match[1].trim();

    // Extrai o nome do digraph
    const nameMatch = content.match(/digraph\s+(\w+)/);
    const name = nameMatch ? nameMatch[1] : `graph_${blocks.length + 1}`;

    blocks.push({ name, content });
  }

  return blocks;
}

function extractGraphBody(dotContent) {
  // Extrai apenas o corpo (nos e arestas) de um digraph
  const match = dotContent.match(/digraph\s+\w+\s*\{([\s\S]*)\}/);
  if (!match) return '';

  let body = match[1];

  // Remove rankdir (definimos uma vez só no nível de topo)
  body = body.replace(/^\s*rankdir\s*=\s*\w+\s*;?\s*$/gm, '');

  return body.trim();
}

function combineGraphs(blocks, skillName) {
  const bodies = blocks.map((block, i) => {
    const body = extractGraphBody(block.content);
    // Envolve cada subgraph em um cluster para agrupamento visual
    return `  subgraph cluster_${i} {
    label="${block.name}";
    ${body.split('\n').map(line => '  ' + line).join('\n')}
  }`;
  });

  return `digraph ${skillName}_combined {
  rankdir=TB;
  compound=true;
  newrank=true;

${bodies.join('\n\n')}
}`;
}

function renderToSvg(dotContent) {
  try {
    return execFileSync('dot', ['-Tsvg'], {
      input: dotContent,
      encoding: 'utf-8',
      maxBuffer: 10 * 1024 * 1024
    });
  } catch (err) {
    console.error('Erro ao executar dot:', err.message);
    if (err.stderr) console.error(err.stderr.toString());
    return null;
  }
}

function main() {
  const args = process.argv.slice(2);
  const combine = args.includes('--combine');
  const skillDirArg = args.find(a => !a.startsWith('--'));

  if (!skillDirArg) {
    console.error('Uso: render-graphs.js <diretório-da-skill> [--combine]');
    console.error('');
    console.error('Opções:');
    console.error('  --combine    Combina todos os diagramas em um único SVG');
    console.error('');
    console.error('Exemplo:');
    console.error('  ./render-graphs.js ../subagent-driven-development');
    console.error('  ./render-graphs.js ../subagent-driven-development --combine');
    process.exit(1);
  }

  const skillDir = path.resolve(skillDirArg);
  const skillFile = path.join(skillDir, 'SKILL.md');
  const skillName = path.basename(skillDir).replace(/-/g, '_');

  if (!fs.existsSync(skillFile)) {
    console.error(`Erro: ${skillFile} não encontrado`);
    process.exit(1);
  }

  // Verifica se o dot está disponível. Executa o binário direto em vez de sondar
  // com `which`, que não é um comando no Windows.
  try {
    execFileSync('dot', ['-V'], { stdio: 'ignore' });
  } catch {
    console.error('Erro: graphviz (dot) não encontrado. Instale com:');
    console.error('  brew install graphviz    # macOS');
    console.error('  apt install graphviz     # Linux');
    process.exit(1);
  }

  const markdown = fs.readFileSync(skillFile, 'utf-8');
  const blocks = extractDotBlocks(markdown);

  if (blocks.length === 0) {
    console.log('Nenhum bloco ```dot encontrado em', skillFile);
    process.exit(0);
  }

  console.log(`Encontrado(s) ${blocks.length} diagrama(s) em ${path.basename(skillDir)}/SKILL.md`);

  const outputDir = path.join(skillDir, 'diagrams');
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir);
  }

  let hadFailure = false;

  if (combine) {
    // Combina todos os grafos em um
    const combined = combineGraphs(blocks, skillName);
    const svg = renderToSvg(combined);
    if (svg) {
      const outputPath = path.join(outputDir, `${skillName}_combined.svg`);
      fs.writeFileSync(outputPath, svg);
      console.log(`  Renderizado: ${skillName}_combined.svg`);

      // Também escreve o fonte dot para depuracao
      const dotPath = path.join(outputDir, `${skillName}_combined.dot`);
      fs.writeFileSync(dotPath, combined);
      console.log(`  Fonte: ${skillName}_combined.dot`);
    } else {
      console.error('  Falha ao renderizar o diagrama combinado');
      hadFailure = true;
    }
  } else {
    // Renderiza cada um separadamente
    for (const block of blocks) {
      const svg = renderToSvg(block.content);
      if (svg) {
        const outputPath = path.join(outputDir, `${block.name}.svg`);
        fs.writeFileSync(outputPath, svg);
        console.log(`  Renderizado: ${block.name}.svg`);
      } else {
        console.error(`  Falhou: ${block.name}`);
        hadFailure = true;
      }
    }
  }

  console.log(`\nSaida: ${outputDir}/`);

  if (hadFailure) {
    process.exit(1);
  }
}

main();

