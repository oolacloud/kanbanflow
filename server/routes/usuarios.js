import { Router } from 'express';
import { authMiddleware } from '../middleware/authMiddleware.js';
import { getUsuarios, createUsuario, updateUsuario, deleteUsuario } from '../controllers/usuariosController.js';

const router = Router();
router.use(authMiddleware);
router.get('/', getUsuarios);
router.post('/', createUsuario);
router.put('/:id', updateUsuario);
router.delete('/:id', deleteUsuario);
export default router;
