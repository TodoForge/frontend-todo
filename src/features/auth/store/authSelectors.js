// Auth selectors
export const selectAuth = (state) => state.auth;

export const selectUser = (state) => state.auth.user;

export const selectToken = (state) => state.auth.token;

export const selectIsAuthenticated = (state) => state.auth.isAuthenticated;

export const selectAuthLoading = (state) => state.auth.loading;

export const selectAuthError = (state) => state.auth.error;

export const selectLoginForm = (state) => state.auth.loginForm;

export const selectRegisterForm = (state) => state.auth.registerForm;

export const selectLoginFormData = (state) => state.auth.loginForm.formData;

export const selectLoginFormErrors = (state) => state.auth.loginForm.errors;

export const selectLoginFormLoading = (state) => state.auth.loginForm.isLoading;

export const selectRegisterFormData = (state) => state.auth.registerForm.formData;

export const selectRegisterFormErrors = (state) => state.auth.registerForm.errors;

export const selectRegisterFormLoading = (state) => state.auth.registerForm.isLoading;

export const selectRegisterFormStep = (state) => state.auth.registerForm.currentStep;