import { AuthUser, LoginRequest, LoginResponse } from '../../types/auth';
import { baseApi } from '../baseApi';

const authApi = {
  async login(credentials: LoginRequest): Promise<LoginResponse> {
    const response = await baseApi.post('/auth/login', credentials);
    return response.data;
  },

  async getMe(): Promise<AuthUser> {
    const response = await baseApi.get('/auth/me');
    return response.data;
  },
};

export { authApi };
