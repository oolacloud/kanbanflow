import { Router } from 'express';
import { authMiddleware } from '../middleware/authMiddleware.js';
import { getBitacora } from '../controllers/bitacoraController.js';

const router = Router();
router.use(authMiddleware);
router.get('/', getBitacora);
export default router;
