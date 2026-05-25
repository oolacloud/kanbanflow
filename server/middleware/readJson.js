import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.join(__dirname, '../data');

export async function readJson(filename) {
  const content = await fs.readFile(path.join(dataDir, filename), 'utf-8');
  return JSON.parse(content);
}

export async function writeJson(filename, data) {
  await fs.writeFile(
    path.join(dataDir, filename),
    JSON.stringify(data, null, 2),
    'utf-8'
  );
}
