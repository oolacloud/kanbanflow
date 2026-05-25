import bcrypt from 'bcryptjs';
import { readJson, writeJson } from '../middleware/readJson.js';

function stripPassword(u) {
  const { password: _pw, ...rest } = u;
  return rest;
}

export async function getUsuarios(_req, res) {
  const usuarios = await readJson('usuarios.json');
  res.json(usuarios.map(stripPassword));
}

export async function createUsuario(req, res) {
  const { nombre, puesto, correo, celular, password } = req.body;
  if (!nombre || !correo || !password)
    return res.status(400).json({ error: 'nombre, correo y password son requeridos' });

  const usuarios = await readJson('usuarios.json');
  if (usuarios.some(u => u.correo === correo.trim().toLowerCase()))
    return res.status(409).json({ error: 'Correo ya registrado' });

  const hashed = await bcrypt.hash(password, 10);
  const newUser = {
    id: (usuarios[usuarios.length - 1]?.id ?? 0) + 1,
    nombre: nombre.trim(),
    puesto: puesto?.trim() ?? '',
    correo: correo.trim().toLowerCase(),
    celular: celular?.trim() ?? '',
    password: hashed,
  };
  usuarios.push(newUser);
  await writeJson('usuarios.json', usuarios);
  res.status(201).json(stripPassword(newUser));
}

export async function updateUsuario(req, res) {
  const id = parseInt(req.params.id, 10);
  const usuarios = await readJson('usuarios.json');
  const idx = usuarios.findIndex(u => u.id === id);
  if (idx === -1) return res.status(404).json({ error: 'Usuario no encontrado' });

  const { nombre, puesto, correo, celular, password } = req.body;
  if (password) usuarios[idx].password = await bcrypt.hash(password, 10);
  if (nombre) usuarios[idx].nombre = nombre.trim();
  if (puesto !== undefined) usuarios[idx].puesto = puesto.trim();
  if (correo) usuarios[idx].correo = correo.trim().toLowerCase();
  if (celular !== undefined) usuarios[idx].celular = celular.trim();

  await writeJson('usuarios.json', usuarios);
  res.json(stripPassword(usuarios[idx]));
}

export async function deleteUsuario(req, res) {
  const id = parseInt(req.params.id, 10);
  const usuarios = await readJson('usuarios.json');
  const filtered = usuarios.filter(u => u.id !== id);
  if (filtered.length === usuarios.length)
    return res.status(404).json({ error: 'Usuario no encontrado' });

  await writeJson('usuarios.json', filtered);
  res.json({ ok: true });
}
