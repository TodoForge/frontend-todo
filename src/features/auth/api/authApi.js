import apiClient from '../../../config/axiosConfig';

// Login API (Todoist-style)
export const loginUser = async (credentials) => {
  const response = await apiClient.post('/api/todoist/login', credentials);
  return response.data;
};

// Registration API (Todoist-style - minimal fields only)
export const registerUser = async (userData) => {
  const response = await apiClient.post('/api/todoist/signup', {
    name: userData.name || userData.fullName,
    email: userData.email,
    password: userData.password,
    phoneNumber: userData.phoneNumber
  });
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

// Email verification API
export const sendEmailVerification = async (email) => {
  const response = await apiClient.post('/api/auth/send-verification', { email });
  return response.data;
};

// Verify email API
export const verifyEmail = async (token) => {
  const response = await apiClient.post('/api/auth/verify-email', { token });
  return response.data;
};

// Resend verification email API
export const resendVerificationEmail = async (email) => {
  const response = await apiClient.post('/api/auth/resend-verification', { email });
  return response.data;
};

// Password reset request API
export const requestPasswordReset = async (email) => {
  const response = await apiClient.post('/api/auth/forgot-password', { email });
  return response.data;
};

// Password reset API
export const resetPassword = async (token, newPassword) => {
  const response = await apiClient.post('/api/auth/reset-password', { token, newPassword });
  return response.data;
};

// Fetch purposes for registration flow
export const fetchPurposes = async () => {
  const response = await apiClient.get('/api/registration/purposes');
  return response.data;
};

// Select purpose for user
export const selectUserPurpose = async (email, purpose) => {
  const response = await apiClient.post('/api/registration/select-purpose', { email, purpose });
  return response.data;
};

// Fetch integrations for registration flow
export const fetchIntegrations = async () => {
  const response = await apiClient.get('/api/registration/integrations');
  return response.data;
};

// Select integrations for user
export const selectUserIntegrations = async (email, integrations) => {
  const response = await apiClient.post('/api/registration/select-integrations', { email, integrations });
  return response.data;
};
