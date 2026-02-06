import { Router } from 'express';
import { authenticate } from 'passport';
import { signup, login, googleAuthCallback } from '../controllers/authController';

const router = Router();

router.post('/signup', signup);
router.post('/login', login);

router.get(
  '/auth/google',
  authenticate('google', { scope: ['profile', 'email'] })
);

router.get(
  '/auth/google/callback',
  authenticate('google', { session: false }),
  googleAuthCallback
);

export default router;
