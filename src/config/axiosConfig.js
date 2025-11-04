import axios from 'axios';
import store from '../store';

// Helper functions for cookies
const getCookie = (name) => {
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) return parts.pop().split(';').shift();
  return null;
};

const getAccessToken = () => getCookie('access_token');
const getRefreshToken = () => getCookie('refresh_token');
const clearTokens = () => {
  // Clear cookies by setting them to expire
  document.cookie = 'access_token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
  document.cookie = 'refresh_token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
};

// Service URLs based on backend configuration
const AUTH_SERVICE_URL = import.meta.env.VITE_AUTH_SERVICE_URL || 'http://localhost:8082';
const TODO_SERVICE_URL = import.meta.env.VITE_TODO_SERVICE_URL || 'http://localhost:8081';

// Auth Service Client (Port 8082)
export const authClient = axios.create({
  baseURL: AUTH_SERVICE_URL,
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
  withCredentials: true,
});

// Todo Service Client (Port 8081)
export const todoClient = axios.create({
  baseURL: TODO_SERVICE_URL,
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
  withCredentials: true,
});

// 🔹 Request Interceptor
const addRequestInterceptor = (client) => {
  client.interceptors.request.use(
    (config) => {
      console.log(`🚀 Request: ${config.method?.toUpperCase()} ${config.url}`);

      const accessToken = getAccessToken();
      const refreshToken = getRefreshToken();
      if (accessToken) config.headers.Authorization = `Bearer ${accessToken}`;
      if (refreshToken) config.headers['X-Refresh-Token'] = refreshToken;

      return config;
    },
    (error) => Promise.reject(error)
  );
};

// 🔹 Response Interceptor
const addResponseInterceptor = (client) => {
  client.interceptors.response.use(
    (response) => {
      console.log(`✅ Response: ${response.status} ${response.config.url}`);
      return response;
    },
    (error) => {
      const status = error.response?.status;

      if (status === 401) {
        store.dispatch({ type: 'auth/logout' });
        clearTokens();
        window.location.href = '/login';
      } else if (status === 403) {
        console.warn('Access denied');
      } else if (status >= 500) {
        console.error('Server error');
      } else if (!error.response) {
        console.error('Network error');
      }

      return Promise.reject(error);
    }
  );
};

// Apply interceptors to both service clients
[authClient, todoClient].forEach((client) => {
  addRequestInterceptor(client);
  addResponseInterceptor(client);
});

// Default export for backward compatibility (using authClient as default)
export default authClient;
