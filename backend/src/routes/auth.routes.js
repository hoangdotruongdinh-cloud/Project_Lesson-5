import express from 'express';
import { register, login, getProfile } from '../controllers/auth.controller.js';

const router = express.Router();

// Định nghĩa các endpoint cho auth
router.post('/register', register);
router.post('/login', login);
router.get('/profile', getProfile);

export default router;
