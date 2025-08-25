import axios, { AxiosError, AxiosResponse, InternalAxiosRequestConfig } from 'axios';

const baseApi = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3001/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

let getTokenCallback: (() => string | null) | null = null;
let logoutCallback: (() => void) | null = null;

export const setStoreCallbacks = (
  getToken: () => string | null,
  logout: () => void
) => {
  getTokenCallback = getToken;
  logoutCallback = logout;
};

baseApi.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = getTokenCallback ? getTokenCallback() : null;
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error: AxiosError) => {
    return Promise.reject(error);
  }
);

baseApi.interceptors.response.use(
  (response: AxiosResponse) => response,
  (error: AxiosError) => {
    if (error.response?.status === 401) {
      if (logoutCallback) {
        logoutCallback();
      }
      
      if (typeof window !== 'undefined') {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

export { baseApi };
