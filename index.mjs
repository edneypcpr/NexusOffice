import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export async function buildManifest(root = process.cwd()) {
  root = root instanceof URL ? fileURLToPath(root) : path.resolve(root);
  const entries = await fs.readdir(root, { withFileTypes: true });
  return {
    root: path.resolve(root),
    files: entries.filter((entry) => entry.isFile()).map((entry) => entry.name).sort(),
    directories: entries.filter((entry) => entry.isDirectory()).map((entry) => entry.name).sort()
  };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  console.log(JSON.stringify(await buildManifest(), null, 2));
}
