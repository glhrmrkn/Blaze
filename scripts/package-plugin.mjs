#!/usr/bin/env node
// Blaze — empacotador do plugin.
//
// Gera o ZIP importavel em Extensions -> Plugins -> Add Plugins -> Import plugin.
//
//   node scripts/package-plugin.mjs [raiz-do-plugin] [destino.zip]
//
// O ZIP contém uma pasta de topo única (o nome do plugin), como exige o importador.

import { readFileSync, readdirSync, writeFileSync, mkdirSync, statSync, existsSync } from 'node:fs';
import { join, relative, resolve, dirname, basename } from 'node:path';
import { fileURLToPath } from 'node:url';
import { deflateRawSync } from 'node:zlib';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(process.argv[2] || join(here, '..'));
const manifest = JSON.parse(readFileSync(join(root, '.qoder-plugin', 'plugin.json'), 'utf8'));
const pluginName = manifest.name;
const output = resolve(process.argv[3] || join(root, 'dist', `${pluginName}-${manifest.version}.zip`));

const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let i = 0; i < 256; i += 1) {
    let c = i;
    for (let k = 0; k < 8; k += 1) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    table[i] = c >>> 0;
  }
  return table;
})();

function crc32(buffer) {
  let crc = 0xffffffff;
  for (let i = 0; i < buffer.length; i += 1) {
    crc = CRC_TABLE[(crc ^ buffer[i]) & 0xff] ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function dosStamp(date) {
  const year = Math.max(1980, date.getFullYear());
  return {
    time: (date.getHours() << 11) | (date.getMinutes() << 5) | (date.getSeconds() >> 1),
    date: ((year - 1980) << 9) | ((date.getMonth() + 1) << 5) | date.getDate(),
  };
}

function collect(dir, base = dir, out = []) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === 'node_modules' || entry.name === '.git' || entry.name === 'dist') continue;
    const full = join(dir, entry.name);
    if (entry.isDirectory()) collect(full, base, out);
    else out.push(full);
  }
  return out;
}

const files = collect(root).sort();
const chunks = [];
const central = [];
let offset = 0;

for (const file of files) {
  const name = `${pluginName}/${relative(root, file).split('\\').join('/')}`;
  const nameBytes = Buffer.from(name, 'utf8');
  const raw = readFileSync(file);
  const compressed = deflateRawSync(raw, { level: 9 });
  const useDeflate = compressed.length < raw.length;
  const payload = useDeflate ? compressed : raw;
  const method = useDeflate ? 8 : 0;
  const crc = crc32(raw);
  const { time, date } = dosStamp(statSync(file).mtime);

  const local = Buffer.alloc(30);
  local.writeUInt32LE(0x04034b50, 0);
  local.writeUInt16LE(20, 4);
  local.writeUInt16LE(0x0800, 6); // UTF-8
  local.writeUInt16LE(method, 8);
  local.writeUInt16LE(time, 10);
  local.writeUInt16LE(date, 12);
  local.writeUInt32LE(crc, 14);
  local.writeUInt32LE(payload.length, 18);
  local.writeUInt32LE(raw.length, 22);
  local.writeUInt16LE(nameBytes.length, 26);
  local.writeUInt16LE(0, 28);

  chunks.push(local, nameBytes, payload);

  const entry = Buffer.alloc(46);
  entry.writeUInt32LE(0x02014b50, 0);
  entry.writeUInt16LE(20, 4);
  entry.writeUInt16LE(20, 6);
  entry.writeUInt16LE(0x0800, 8);
  entry.writeUInt16LE(method, 10);
  entry.writeUInt16LE(time, 12);
  entry.writeUInt16LE(date, 14);
  entry.writeUInt32LE(crc, 16);
  entry.writeUInt32LE(payload.length, 20);
  entry.writeUInt32LE(raw.length, 24);
  entry.writeUInt16LE(nameBytes.length, 28);
  entry.writeUInt16LE(0, 30);
  entry.writeUInt16LE(0, 32);
  entry.writeUInt16LE(0, 34);
  entry.writeUInt16LE(0, 36);
  entry.writeUInt32LE((0o100644 << 16) >>> 0, 38);
  entry.writeUInt32LE(offset, 42);
  central.push(entry, nameBytes);

  offset += local.length + nameBytes.length + payload.length;
}

const centralBuffer = Buffer.concat(central);
const end = Buffer.alloc(22);
end.writeUInt32LE(0x06054b50, 0);
end.writeUInt16LE(0, 4);
end.writeUInt16LE(0, 6);
end.writeUInt16LE(files.length, 8);
end.writeUInt16LE(files.length, 10);
end.writeUInt32LE(centralBuffer.length, 12);
end.writeUInt32LE(offset, 16);
end.writeUInt16LE(0, 20);

mkdirSync(dirname(output), { recursive: true });
writeFileSync(output, Buffer.concat([...chunks, centralBuffer, end]));

const sizeKb = statSync(output).size / 1024;
console.log(`ZIP: ${output}`);
console.log(`${files.length} arquivos, ${sizeKb.toFixed(1)} KB, pasta de topo "${pluginName}/"`);
console.log('Instalar em: Extensions -> Plugins -> Add Plugins -> Import plugin');


