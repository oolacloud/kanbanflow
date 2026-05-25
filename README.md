# KanbanFlow

Tablero Kanban para gestión de historias de usuario estilo Scrum/Jira.

## Stack
- **Frontend:** React + Vite + Zustand + TailwindCSS + @dnd-kit
- **Backend:** Node.js + Express + JSON file storage + bcryptjs + Nodemailer

## Instalación y desarrollo

```bash
# 1. Clonar repo e instalar dependencias
npm install
cd client && npm install && cd ..
cd server && npm install && cd ..

# 2. Configurar variables de entorno
cp .env.example server/.env
# Editar server/.env con tus valores

# 3. Cargar datos de demostración
npm run seed

# 4. Iniciar servidor de desarrollo
npm run dev
# Frontend: http://localhost:5173
# Backend:  http://localhost:3001
```

### Credenciales demo
| Correo | Contraseña | Puesto |
|---|---|---|
| juan@test.com | 123456 | Scrum Master |
| ana@test.com | 123456 | Developer |
| luis@test.com | 123456 | Developer |

## Deploy

### Frontend → name.com
1. `npm run build` (genera `client/dist/`)
2. Subir contenido de `client/dist/` a `public_html/` via FTP
3. Crear `public_html/.htaccess` con el contenido del archivo `.htaccess` incluido en este repo

### Backend → Railway
1. Push repo a GitHub
2. Crear proyecto en Railway → "Deploy from GitHub repo"
3. Start command: `npm start`
4. Agregar variables de entorno en Railway dashboard:
   - `PORT`, `CLIENT_URL`, `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`
5. Copiar URL de Railway y usarla como `VITE_API_URL` al hacer el build

### Email SMTP (Gmail)
Configurar en `server/.env`:
```
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=tu@gmail.com
SMTP_PASS=contraseña_de_aplicacion_gmail
```
> Requiere "Contraseña de aplicación" de Google (no la contraseña normal). Activa 2FA primero.

## Scripts disponibles

| Script | Descripción |
|---|---|
| `npm run dev` | Inicia frontend y backend en paralelo |
| `npm run build` | Compila el frontend para producción |
| `npm start` | Inicia solo el backend (para Railway) |
| `npm run seed` | Carga datos de demostración |
