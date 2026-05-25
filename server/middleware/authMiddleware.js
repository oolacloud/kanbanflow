import { readJson } from './readJson.js';

export async function authMiddleware(req, res, next) {
  const userId = parseInt(req.headers['x-user-id'], 10);
  if (!userId) return res.status(401).json({ error: 'No autenticado' });

  const usuarios = await readJson('usuarios.json');
  const exists = usuarios.some(u => u.id === userId);
  if (!exists) return res.status(401).json({ error: 'Usuario no válido' });

  req.userId = userId;
  next();
}
