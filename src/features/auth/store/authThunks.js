import { createAsyncThunk } from '@reduxjs/toolkit';
import { 
  loginUser, 
  registerUser, 
  addUserToOrganization, 
  logoutUser, 
  refreshToken, 
  getCurrentUser 
} from '../api/authApi';
import { 
  loginStart, 
  loginSuccess, 
  loginFailure, 
  logout 
} from './authSlice';

// Login user thunk
export const loginUserThunk = createAsyncThunk(
  'auth/loginUser',
  async (credentials, { dispatch, rejectWithValue }) => {
    try {
      dispatch(loginStart());
      const response = await loginUser(credentials);
      
      // Store token in localStorage
      if (response.token) {
        localStorage.setItem('todo_auth_token', response.token);
      }
      
      dispatch(loginSuccess({
        user: response,
        token: response.token
      }));
      
      return response;
    } catch (error) {
      dispatch(loginFailure(error.response?.data?.message || error.message));
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

// Register user thunk
export const registerUserThunk = createAsyncThunk(
  'auth/registerUser',
  async (userData, { rejectWithValue }) => {
    try {
      const response = await registerUser(userData);
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

// Add user to organization thunk (Admin only)
export const addUserToOrganizationThunk = createAsyncThunk(
  'auth/addUserToOrganization',
  async (userData, { rejectWithValue }) => {
    try {
      const response = await addUserToOrganization(userData);
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

// Logout user thunk
export const logoutUserThunk = createAsyncThunk(
  'auth/logoutUser',
  async (_, { dispatch, rejectWithValue }) => {
    try {
      await logoutUser();
      dispatch(logout());
      return true;
    } catch (error) {
      // Even if logout fails on server, clear local state
      dispatch(logout());
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

// Refresh token thunk
export const refreshTokenThunk = createAsyncThunk(
  'auth/refreshToken',
  async (refreshToken, { rejectWithValue }) => {
    try {
      const response = await refreshToken(refreshToken);
      if (response.accessToken) {
        localStorage.setItem('todo_auth_token', response.accessToken);
      }
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

// Get current user thunk
export const getCurrentUserThunk = createAsyncThunk(
  'auth/getCurrentUser',
  async (_, { rejectWithValue }) => {
    try {
      const response = await getCurrentUser();
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);