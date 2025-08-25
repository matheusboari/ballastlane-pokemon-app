import { Router, Request, Response } from 'express';
import { AuthService } from '../../infra/auth-service';
import { validateRequest } from '../middleware/validation';
import { loginSchema } from '../schemas/auth-schemas';
import { authMiddleware, AuthenticatedRequest } from '../middleware/auth';

const router: Router = Router();
const authService = new AuthService();

// POST /api/auth/login
router.post('/login', validateRequest(loginSchema), (req: Request, res: Response) => {
  const { username, password } = req.body;

  if (!authService.validateCredentials({ username, password })) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  const response = authService.generateToken(username);
  return res.json(response);
});

// GET /api/auth/me
router.get('/me', authMiddleware, (req: AuthenticatedRequest, res: Response) => {
  res.json({ username: req.user?.username });
});

export default router;
