import apiClient from '../../../config/axiosConfig';

// Login API
export const loginUser = async (credentials) => {
  const response = await apiClient.post('/api/auth/login', credentials);
  return response.data;
};

// Registration API
export const registerUser = async (userData) => {
  const response = await apiClient.post('/api/auth/register', userData);
  return response.data;
};

// Admin add user to organization API
export const addUserToOrganization = async (userData) => {
  const response = await apiClient.post('/api/auth/admin/add-user', userData);
  return response.data;
};

// Logout API
export const logoutUser = async () => {
  const response = await apiClient.post('/api/auth/logout');
  return response.data;
};

// Refresh token API
export const refreshToken = async (refreshToken) => {
  const response = await apiClient.post('/api/auth/refresh', { refreshToken });
  return response.data;
};

// Get current user API
export const getCurrentUser = async () => {
  const response = await apiClient.get('/api/auth/me');
  return response.data;
};
