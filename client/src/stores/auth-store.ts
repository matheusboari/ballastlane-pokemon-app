import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { AuthState, LoginRequest } from '../types/auth';
import { authApi } from '../services/auth/api';
import { setStoreCallbacks } from '../services/baseApi';

interface AuthStore extends AuthState {
  login: (credentials: LoginRequest) => Promise<boolean>;
  logout: () => void;
  checkAuth: () => Promise<void>;
  setLoading: (loading: boolean) => void;
}

const initialState: AuthState = {
  user: null,
  token: null,
  isAuthenticated: false,
  isLoading: false,
};

export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => {
      setStoreCallbacks(
        () => get().token,
        () => set(initialState)
      );
      
      return {
        ...initialState,

        login: async (credentials: LoginRequest) => {
          try {
            set({ isLoading: true });
            const response = await authApi.login(credentials);
            
            if (response.token) {
              set({
                token: response.token,
                isAuthenticated: true,
                isLoading: false,
              });
              
              const user = await authApi.getMe();
              set({
                user,
                isLoading: false,
              });
              return true;
            }
            return false;
          } catch (error) {
            set({ isLoading: false });
            return false;
          }
        },

        logout: () => {
          set(initialState);
        },

        checkAuth: async () => {
          const { token } = get();
          if (!token) {
            set({ isAuthenticated: false, user: null });
            return;
          }

          try {
            set({ isLoading: true });
            const user = await authApi.getMe();
            set({
              user,
              isAuthenticated: true,
              isLoading: false,
            });
          } catch (error) {
            set({
              user: null,
              token: null,
              isAuthenticated: false,
              isLoading: false,
            });
          }
        },

        setLoading: (isLoading: boolean) => {
          set({ isLoading });
        },
      };
    },
    {
      name: 'pokemon-auth',
      partialize: (state) => ({
        token: state.token,
        user: state.user,
      }),
    }
  )
);
