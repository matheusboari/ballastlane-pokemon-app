import { AuthService } from '../infra/auth-service';

describe('AuthService', () => {
  let authService: AuthService;

  beforeEach(() => {
    authService = new AuthService();
  });

  describe('validateCredentials', () => {
    it('should return true for valid credentials', () => {
      const result = authService.validateCredentials({
        username: 'admin',
        password: 'admin'
      });
      expect(result).toBe(true);
    });

    it('should return false for invalid credentials', () => {
      const result = authService.validateCredentials({
        username: 'admin',
        password: 'wrong'
      });
      expect(result).toBe(false);
    });

    it('should return false for invalid user', () => {
      const result = authService.validateCredentials({
        username: 'user',
        password: 'admin'
      });
      expect(result).toBe(false);
    });
  });

  describe('generateToken', () => {
    it('should generate a valid token', () => {
      const result = authService.generateToken('admin');
      expect(result.token).toBeDefined();
      expect(typeof result.token).toBe('string');
      expect(result.token.length).toBeGreaterThan(0);
    });
  });

  describe('verifyToken', () => {
    it('should verify a valid token', () => {
      const { token } = authService.generateToken('admin');
      const result = authService.verifyToken(token);
      expect(result).toEqual({ username: 'admin' });
    });

    it('should return null for invalid token', () => {
      const result = authService.verifyToken('invalid-token');
      expect(result).toBeNull();
    });
  });

  describe('extractTokenFromHeader', () => {
    it('should extract token from valid header', () => {
      const header = 'Bearer valid-token';
      const result = authService.extractTokenFromHeader(header);
      expect(result).toBe('valid-token');
    });

    it('should return null for header without Bearer', () => {
      const header = 'valid-token';
      const result = authService.extractTokenFromHeader(header);
      expect(result).toBeNull();
    });

    it('should return null for undefined header', () => {
      const result = authService.extractTokenFromHeader(undefined);
      expect(result).toBeNull();
    });
  });
});
