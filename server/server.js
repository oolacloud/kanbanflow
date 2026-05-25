import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import authRoutes from './routes/auth.js';
import usuariosRoutes from './routes/usuarios.js';
import historiasRoutes from './routes/historias.js';
import bitacoraRoutes from './routes/bitacora.js';

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 3001;

app.use(express.json({ limit: '1mb' }));
app.use(cors({ origin: process.env.CLIENT_URL || '*' }));

app.use('/api', authRoutes);
app.use('/api/usuarios', usuariosRoutes);
app.use('/api/historias', historiasRoutes);
app.use('/api/bitacora', bitacoraRoutes);

// Health check
app.get('/api/health', (_req, res) => res.json({ ok: true }));

// Serve React build in production
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, '../client/dist')));
  app.get('*', (_req, res) =>
    res.sendFile(path.join(__dirname, '../client/dist/index.html'))
  );
}

const server = app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
server.on('error', err => {
  console.error('Server error:', err.message);
  process.exit(1);
});
