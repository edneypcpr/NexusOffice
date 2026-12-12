import test from 'node:test';
import assert from 'node:assert/strict';
import { buildManifest } from '../src/index.mjs';

test('baseline P0 consegue ler o diretório do projeto', async () => {
  const manifest = await buildManifest(new URL('..', import.meta.url));
  assert.ok(manifest.files.includes('package.json'));
  assert.ok(manifest.directories.includes('src'));
  assert.ok(manifest.directories.includes('tests'));
});
