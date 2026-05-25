import { readJson } from '../middleware/readJson.js';

export async function getBitacora(_req, res) {
  const bitacora = await readJson('bitacora.json');
  res.json(bitacora);
}
