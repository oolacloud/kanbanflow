import { Router } from 'express';
import { authMiddleware } from '../middleware/authMiddleware.js';
import { getHistorias, createHistoria, updateHistoria, deleteHistoria } from '../controllers/historiasController.js';

const router = Router();
router.use(authMiddleware);
router.get('/', getHistorias);
router.post('/', createHistoria);
router.put('/:id', updateHistoria);
router.delete('/:id', deleteHistoria);
export default router;
