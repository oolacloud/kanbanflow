import { readJson, writeJson } from '../middleware/readJson.js';
import { sendEmail } from '../services/emailService.js';

async function addBitacoraEntry({ usuarioId, usuarioNombre, accion, historiaId, historiaTitulo, detalle }) {
  const bitacora = await readJson('bitacora.json');
  const entry = {
    id: (bitacora[bitacora.length - 1]?.id ?? 0) + 1,
    fecha: new Date().toISOString(),
    usuarioId,
    usuarioNombre,
    accion,
    historiaId,
    historiaTitulo,
    detalle,
  };
  bitacora.push(entry);
  await writeJson('bitacora.json', bitacora);
  return entry;
}

export async function getHistorias(_req, res) {
  const historias = await readJson('historias.json');
  res.json(historias);
}

export async function createHistoria(req, res) {
  const { titulo, descripcion, fecha, status, prioridad, asignadoA, etiquetas } = req.body;
  if (!titulo || !descripcion || !fecha)
    return res.status(400).json({ error: 'titulo, descripcion y fecha son requeridos' });

  const historias = await readJson('historias.json');
  const usuarios = await readJson('usuarios.json');
  const actor = usuarios.find(u => u.id === req.userId);

  const now = new Date().toISOString();
  const nueva = {
    id: (historias[historias.length - 1]?.id ?? 0) + 1,
    titulo: titulo.trim(),
    descripcion: descripcion.trim(),
    fecha,
    status: status ?? 'Product Backlog',
    prioridad: prioridad ?? 'Media',
    asignadoA: asignadoA ?? null,
    etiquetas: etiquetas ?? [],
    comentarios: [],
    creadoEn: now,
    actualizadoEn: now,
  };
  historias.push(nueva);
  await writeJson('historias.json', historias);

  await addBitacoraEntry({
    usuarioId: req.userId,
    usuarioNombre: actor?.nombre ?? 'Sistema',
    accion: 'CREAR_HISTORIA',
    historiaId: nueva.id,
    historiaTitulo: nueva.titulo,
    detalle: `Historia creada con status '${nueva.status}'`,
  });

  sendEmail({
    to: actor?.correo,
    subject: `Nueva historia: ${nueva.titulo}`,
    text: `Se creó la historia "${nueva.titulo}" con prioridad ${nueva.prioridad}.`,
  }).catch(() => {});

  res.status(201).json(nueva);
}

export async function updateHistoria(req, res) {
  const id = parseInt(req.params.id, 10);
  const historias = await readJson('historias.json');
  const idx = historias.findIndex(h => h.id === id);
  if (idx === -1) return res.status(404).json({ error: 'Historia no encontrada' });

  const usuarios = await readJson('usuarios.json');
  const actor = usuarios.find(u => u.id === req.userId);
  const prev = { ...historias[idx] };

  const allowed = ['titulo', 'descripcion', 'fecha', 'status', 'prioridad', 'asignadoA', 'etiquetas', 'comentarios'];
  for (const key of allowed) {
    if (req.body[key] !== undefined) historias[idx][key] = req.body[key];
  }
  historias[idx].actualizadoEn = new Date().toISOString();
  await writeJson('historias.json', historias);

  if (prev.status !== historias[idx].status) {
    await addBitacoraEntry({
      usuarioId: req.userId,
      usuarioNombre: actor?.nombre ?? 'Sistema',
      accion: 'CAMBIAR_STATUS',
      historiaId: id,
      historiaTitulo: historias[idx].titulo,
      detalle: `De '${prev.status}' → '${historias[idx].status}'`,
    });
    sendEmail({
      to: actor?.correo,
      subject: `Historia actualizada: ${historias[idx].titulo}`,
      text: `El status cambió de "${prev.status}" a "${historias[idx].status}".`,
    }).catch(() => {});
  }

  if (prev.asignadoA !== historias[idx].asignadoA) {
    const prevUser = usuarios.find(u => u.id === prev.asignadoA);
    const newUser = usuarios.find(u => u.id === historias[idx].asignadoA);
    await addBitacoraEntry({
      usuarioId: req.userId,
      usuarioNombre: actor?.nombre ?? 'Sistema',
      accion: 'CAMBIAR_ASIGNADO',
      historiaId: id,
      historiaTitulo: historias[idx].titulo,
      detalle: `De '${prevUser?.nombre ?? 'Sin asignar'}' → '${newUser?.nombre ?? 'Sin asignar'}'`,
    });
    sendEmail({
      to: newUser?.correo,
      subject: `Historia asignada: ${historias[idx].titulo}`,
      text: `Se te asignó la historia "${historias[idx].titulo}".`,
    }).catch(() => {});
  }

  res.json(historias[idx]);
}

export async function deleteHistoria(req, res) {
  const id = parseInt(req.params.id, 10);
  const historias = await readJson('historias.json');
  const historia = historias.find(h => h.id === id);
  if (!historia) return res.status(404).json({ error: 'Historia no encontrada' });

  const usuarios = await readJson('usuarios.json');
  const actor = usuarios.find(u => u.id === req.userId);

  await writeJson('historias.json', historias.filter(h => h.id !== id));

  await addBitacoraEntry({
    usuarioId: req.userId,
    usuarioNombre: actor?.nombre ?? 'Sistema',
    accion: 'ELIMINAR_HISTORIA',
    historiaId: id,
    historiaTitulo: historia.titulo,
    detalle: `Historia eliminada`,
  });

  res.json({ ok: true });
}
