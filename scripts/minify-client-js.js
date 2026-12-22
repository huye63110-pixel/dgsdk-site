#!/usr/bin/env node
// Astro copies files in public/ unchanged. Keep the source and script URLs
// intact and only minify the four standalone scripts that the audit flagged.
import { readFileSync, writeFileSync } from 'node:fs';
import { Script } from 'node:vm';
import { transformSync } from 'esbuild';

const files = ['measurement', 'home-v12', 'certificate-carousel', 'hero-stats-countup'];

for (const file of files) {
  const path = 'js/' + file + '.js';
  const source = readFileSync('public/' + path, 'utf8');
  const { code } = transformSync(source, {
    sourcefile: path,
    minify: true,
    target: 'es2020',
    charset: 'utf8',
    legalComments: 'inline',
  });
  // These are classic deferred scripts, so the output must parse as a script.
  new Script(code, { filename: path });
  const out = 'dist/' + path;
  if (readFileSync(out, 'utf8') !== source) {
    throw new Error('Unexpected build output for ' + path);
  }
  if (Buffer.byteLength(code) < Buffer.byteLength(source)) {
    writeFileSync(out, code);
    console.log(path, Buffer.byteLength(source), '->', Buffer.byteLength(code), 'bytes');
  }
}
