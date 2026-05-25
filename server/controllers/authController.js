import bcrypt from 'bcryptjs';
import { readJson } from '../middleware/readJson.js';

export async function login(req, res) {
  const { correo, password } = req.body;
  if (!correo || !password)
    return res.status(400).json({ error: 'Correo y contraseña requeridos' });

  const usuarios = await readJson('usuarios.json');
  const user = usuarios.find(u => u.correo === correo.trim().toLowerCase());
  if (!user) return res.status(401).json({ error: 'Credenciales inválidas' });

  const valid = await bcrypt.compare(password, user.password);
  if (!valid) return res.status(401).json({ error: 'Credenciales inválidas' });

  const { password: _pw, ...safeUser } = user;
  res.json(safeUser);
}
