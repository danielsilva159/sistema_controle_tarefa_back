import { Router } from 'express';
import authController from '../controllers/auth.controller';

const router = Router();

router.post('/register', authController.registrarUsuario);
router.post('/login', authController.loginUsuario);

export default router;