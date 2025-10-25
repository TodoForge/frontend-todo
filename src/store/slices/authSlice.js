import { createSlice } from '@reduxjs/toolkit';

// Initial state for authentication
const authInitialState = {
  user: null,
  token: localStorage.getItem('todo_auth_token'),
  isAuthenticated: !!localStorage.getItem('todo_auth_token'),
  loading: false,
  error: null
};

// Initial state for login form
const loginFormInitialState = {
  formData: {
    usernameOrEmail: '',
    password: ''
  },
  errors: {},
  isLoading: false
};

// Initial state for register form
const registerFormInitialState = {
  formData: {
    // Basic Information
    fullName: '',
    email: '',
    phoneNumber: '',
    username: '',
    password: '',
    confirmPassword: '',
    dateOfBirth: '',
    purpose: 'PERSONAL',
    
    // Work Information
    department: '',
    workEmail: '',
    workLocation: '',
    
    // Company Information
    companyName: '',
    companyWebsite: '',
    industry: '',
    numberOfEmployees: '',
    companyAddress: '',
    roleInCompany: ''
  },
  errors: {},
  isLoading: false,
  currentStep: 1
};

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    // Authentication state
    ...authInitialState,
    // Login form state
    loginForm: loginFormInitialState,
    // Register form state
    registerForm: registerFormInitialState
  },
  reducers: {
    // Authentication reducers
    loginStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    loginSuccess: (state, action) => {
      state.loading = false;
      state.isAuthenticated = true;
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.error = null;
    },
    loginFailure: (state, action) => {
      state.loading = false;
      state.isAuthenticated = false;
      state.user = null;
      state.token = null;
      state.error = action.payload;
    },
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      state.loading = false;
      state.error = null;
      localStorage.removeItem('todo_auth_token');
    },
    clearError: (state) => {
      state.error = null;
    },
    setUser: (state, action) => {
      state.user = action.payload;
    },

    // Login form reducers
    setLoginFormData: (state, action) => {
      state.loginForm.formData = { ...state.loginForm.formData, ...action.payload };
    },
    setLoginErrors: (state, action) => {
      state.loginForm.errors = action.payload;
    },
    clearLoginErrors: (state) => {
      state.loginForm.errors = {};
    },
    setLoginLoading: (state, action) => {
      state.loginForm.isLoading = action.payload;
    },
    resetLoginForm: (state) => {
      state.loginForm = loginFormInitialState;
    },

    // Register form reducers
    setRegisterFormData: (state, action) => {
      state.registerForm.formData = { ...state.registerForm.formData, ...action.payload };
    },
    setRegisterErrors: (state, action) => {
      state.registerForm.errors = action.payload;
    },
    clearRegisterErrors: (state) => {
      state.registerForm.errors = {};
    },
    setRegisterLoading: (state, action) => {
      state.registerForm.isLoading = action.payload;
    },
    setRegisterCurrentStep: (state, action) => {
      state.registerForm.currentStep = action.payload;
    },
    resetRegisterForm: (state) => {
      state.registerForm = registerFormInitialState;
    }
  }
});

export const { 
  // Authentication actions
  loginStart, 
  loginSuccess, 
  loginFailure, 
  logout, 
  clearError, 
  setUser,
  // Login form actions
  setLoginFormData,
  setLoginErrors,
  clearLoginErrors,
  setLoginLoading,
  resetLoginForm,
  // Register form actions
  setRegisterFormData,
  setRegisterErrors,
  clearRegisterErrors,
  setRegisterLoading,
  setRegisterCurrentStep,
  resetRegisterForm
} = authSlice.actions;

export default authSlice.reducer;