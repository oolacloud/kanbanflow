import bcrypt from 'bcryptjs';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.join(__dirname, '../data');

const usuarios = [
  { id: 1, nombre: 'Juan Pérez', puesto: 'Scrum Master', correo: 'juan@test.com', celular: '5512345678', password: await bcrypt.hash('123456', 10) },
  { id: 2, nombre: 'Ana García', puesto: 'Developer', correo: 'ana@test.com', celular: '5587654321', password: await bcrypt.hash('123456', 10) },
  { id: 3, nombre: 'Luis Torres', puesto: 'Developer', correo: 'luis@test.com', celular: '5511223344', password: await bcrypt.hash('123456', 10) },
];

const historias = [
  { id:1, titulo:'Login de usuarios', descripcion:'Crear pantalla de login con validación', fecha:'2026-05-01', status:'Working On', prioridad:'Alta', asignadoA:1, etiquetas:['auth'], comentarios:[], creadoEn:'2026-05-01T09:00:00Z', actualizadoEn:'2026-05-20T10:00:00Z' },
  { id:2, titulo:'Tablero Kanban base', descripcion:'Implementar columnas y drag & drop', fecha:'2026-05-03', status:'Current Sprint', prioridad:'Alta', asignadoA:2, etiquetas:['frontend','kanban'], comentarios:[], creadoEn:'2026-05-03T09:00:00Z', actualizadoEn:'2026-05-03T09:00:00Z' },
  { id:3, titulo:'API de historias', descripcion:'Endpoints CRUD para historias', fecha:'2026-05-05', status:'Ready for Review', prioridad:'Alta', asignadoA:3, etiquetas:['backend'], comentarios:[], creadoEn:'2026-05-05T09:00:00Z', actualizadoEn:'2026-05-22T09:00:00Z' },
  { id:4, titulo:'Gestión de usuarios', descripcion:'CRUD de usuarios desde la UI', fecha:'2026-05-07', status:'Product Backlog', prioridad:'Media', asignadoA:null, etiquetas:['usuarios'], comentarios:[], creadoEn:'2026-05-07T09:00:00Z', actualizadoEn:'2026-05-07T09:00:00Z' },
  { id:5, titulo:'Dashboard de métricas', descripcion:'Tarjetas con contadores por status', fecha:'2026-05-08', status:'Ready to Start', prioridad:'Baja', asignadoA:2, etiquetas:['dashboard'], comentarios:[], creadoEn:'2026-05-08T09:00:00Z', actualizadoEn:'2026-05-08T09:00:00Z' },
  { id:6, titulo:'Notificaciones por correo', descripcion:'Envío automático con Nodemailer', fecha:'2026-05-10', status:'Backlog Refinement', prioridad:'Media', asignadoA:1, etiquetas:['email'], comentarios:[], creadoEn:'2026-05-10T09:00:00Z', actualizadoEn:'2026-05-10T09:00:00Z' },
  { id:7, titulo:'Modo oscuro', descripcion:'Toggle dark mode en el header', fecha:'2026-05-12', status:'Review', prioridad:'Baja', asignadoA:3, etiquetas:['ui'], comentarios:[], creadoEn:'2026-05-12T09:00:00Z', actualizadoEn:'2026-05-23T09:00:00Z' },
  { id:8, titulo:'Deploy en Railway', descripcion:'Configurar deployment automatizado', fecha:'2026-05-15', status:'Done', prioridad:'Alta', asignadoA:1, etiquetas:['devops'], comentarios:[], creadoEn:'2026-05-15T09:00:00Z', actualizadoEn:'2026-05-24T09:00:00Z' },
  { id:9, titulo:'Bitácora de actividades', descripcion:'Log de acciones en JSON', fecha:'2026-05-18', status:'Ready to Delivery', prioridad:'Media', asignadoA:2, etiquetas:['backend','log'], comentarios:[], creadoEn:'2026-05-18T09:00:00Z', actualizadoEn:'2026-05-24T09:00:00Z' },
];

const bitacora = [
  { id:1, fecha:'2026-05-01T09:00:00Z', usuarioId:1, usuarioNombre:'Juan Pérez', accion:'CREAR_HISTORIA', historiaId:1, historiaTitulo:'Login de usuarios', detalle:"Historia creada con status 'Product Backlog'" },
  { id:2, fecha:'2026-05-20T10:00:00Z', usuarioId:1, usuarioNombre:'Juan Pérez', accion:'CAMBIAR_STATUS', historiaId:1, historiaTitulo:'Login de usuarios', detalle:"De 'Product Backlog' → 'Working On'" },
];

await fs.writeFile(path.join(dataDir, 'usuarios.json'), JSON.stringify(usuarios, null, 2));
await fs.writeFile(path.join(dataDir, 'historias.json'), JSON.stringify(historias, null, 2));
await fs.writeFile(path.join(dataDir, 'bitacora.json'), JSON.stringify(bitacora, null, 2));

console.log('✅ Datos de demostración cargados');
