import { Router } from 'express';
import { GetMe,Login,Register } from '../Controllers/AuthController.js';
import { requireAuth } from '../middlewares/authMiddleware.js';


const router = Router();
router.post('/register',Register);
router.post('/login',Login);
router.get('/me',requireAuth,GetMe);

export default router;