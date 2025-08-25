import jwt from 'jsonwebtoken';
import { LoginRequest, LoginResponse, AuthUser } from '../domain/types';

const JWT_SECRET = process.env['JWT_SECRET'] || 'dev-secret-key-change-in-production';
const JWT_EXPIRES_IN = '24h';

export class AuthService {
  private static readonly VALID_CREDENTIALS = {
    username: 'admin',
    password: 'admin'
  };

  validateCredentials(credentials: LoginRequest): boolean {
    return (
      credentials.username === AuthService.VALID_CREDENTIALS.username &&
      credentials.password === AuthService.VALID_CREDENTIALS.password
    );
  }

  generateToken(username: string): LoginResponse {
    const token = jwt.sign(
      { username, iat: Date.now() },
      JWT_SECRET,
      { expiresIn: JWT_EXPIRES_IN }
    );

    return { token };
  }

  verifyToken(token: string): AuthUser | null {
    try {
      const decoded = jwt.verify(token, JWT_SECRET) as { username: string };
      return { username: decoded.username };
    } catch (error) {
      console.error(error);
      return null;
    }
  }

  extractTokenFromHeader(authHeader: string | undefined): string | null {
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return null;
    }
    return authHeader.substring(7);
  }
}
