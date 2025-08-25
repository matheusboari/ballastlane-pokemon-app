import { Request, Response, NextFunction } from 'express';
import { AuthService } from '../../infra/auth-service';

const authService = new AuthService();

export interface AuthenticatedRequest extends Request {
  user?: {
    username: string;
  };
}

export const authMiddleware = (req: AuthenticatedRequest, res: Response, next: NextFunction): void => {
  try {
    const authHeader = req.headers.authorization;
    const token = authService.extractTokenFromHeader(authHeader);

    if (!token) {
      res.status(401).json({ error: 'Access token not provided' });
      return;
    }

    const user = authService.verifyToken(token);
    if (!user) {
      res.status(401).json({ error: 'Invalid or expired token' });
      return;
    }

    req.user = user;
    next();
  } catch (error) {
    console.error(error);
    res.status(401).json({ error: 'Authentication error' });
  }
};
