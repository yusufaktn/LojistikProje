import axios, { AxiosError, type InternalAxiosRequestConfig } from 'axios';
import { API_BASE_URL } from '@/utils/constants';
import type { ApiError } from '@/types';

// ===== AXIOS INSTANCE =====
export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// ===== REQUEST INTERCEPTOR =====
apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    // Add auth token if available
    const token = localStorage.getItem('auth_token');
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    // Add request timestamp for debugging
    config.headers['X-Request-Time'] = new Date().toISOString();

    return config;
  },
  (error: AxiosError) => {
    console.error('[API] Request error:', error.message);
    return Promise.reject(error);
  }
);

// ===== RESPONSE INTERCEPTOR =====
apiClient.interceptors.response.use(
  (response) => {
    // Return data directly for cleaner usage
    return response;
  },
  (error: AxiosError<ApiError>) => {
    const { response } = error;

    // Handle specific status codes
    if (response) {
      switch (response.status) {
        case 401:
          // Unauthorized - clear token and redirect to login
          localStorage.removeItem('auth_token');
          window.location.href = '/login';
          break;
        case 403:
          console.error('[API] Forbidden: You do not have permission');
          break;
        case 404:
          console.error('[API] Not found:', error.config?.url);
          break;
        case 500:
          console.error('[API] Server error:', response.data?.message);
          break;
        default:
          console.error('[API] Error:', response.data?.message || error.message);
      }
    } else if (error.request) {
      // Network error
      console.error('[API] Network error - no response received');
    } else {
      console.error('[API] Error setting up request:', error.message);
    }

    return Promise.reject(error);
  }
);

export default apiClient;
