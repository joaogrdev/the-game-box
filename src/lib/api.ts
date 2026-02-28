import axios from 'axios';
import { ENV } from '@/src/config/env';
import { getToken, removeToken } from '@/src/lib/auth';

export const api = axios.create({
  baseURL: ENV.API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor de requisição para adicionar token
api.interceptors.request.use(
  config => {
    const token = getToken();
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  error => Promise.reject(error),
);

// Interceptor de resposta para tratar erros globalmente
api.interceptors.response.use(
  response => response,
  error => {
    if (error.response?.status === 401) {
      if (typeof window !== 'undefined') {
        removeToken();
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  },
);
