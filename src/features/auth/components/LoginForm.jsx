import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useLocation } from 'react-router-dom';
import { 
  setLoginFormData, 
  setLoginErrors, 
  clearLoginErrors, 
  setLoginLoading 
} from '../store/authSlice';
import { loginUserThunk } from '../store/authThunks';
import { requestPasswordReset } from '../api/authApi';
import Loader from '../../../components/UI/Loader/Loader';

const LoginForm = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { loginForm } = useSelector((state) => state.auth);
  const { formData, errors, isLoading } = loginForm;
  
  // Check for success message from navigation state
  const successMessage = location.state?.message;
  
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [forgotPasswordEmail, setForgotPasswordEmail] = useState('');
  const [forgotPasswordLoading, setForgotPasswordLoading] = useState(false);
  const [forgotPasswordMessage, setForgotPasswordMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    dispatch(setLoginFormData({ [name]: value }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      dispatch(clearLoginErrors());
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.usernameOrEmail.trim()) {
      newErrors.usernameOrEmail = 'Please enter your email address';
    } else {
      // Basic email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.usernameOrEmail.trim())) {
        newErrors.usernameOrEmail = 'Please enter a valid email address';
      }
    }
    
    if (!formData.password) {
      newErrors.password = 'Please enter your password';
    }
    
    dispatch(setLoginErrors(newErrors));
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    dispatch(setLoginLoading(true));
    
    try {
      const response = await dispatch(loginUserThunk(formData)).unwrap();
      
      // Check if user has completed setup
      if (response.setupCompleted === false) {
        // User hasn't completed setup - go to purpose selection
        navigate('/purpose-selection', { 
          state: { email: formData.usernameOrEmail, name: response.fullName } 
        });
      } else {
        // User has completed setup - go to dashboard
        navigate('/dashboard');
      }
    } catch (error) {
      console.error('Login error:', error);
      
      // Handle specific error messages from backend
      let errorMessage = 'Login failed. Please try again.';
      
      if (error.message) {
        if (error.message.includes('Invalid email or password')) {
          errorMessage = 'Invalid email or password. Please check your credentials and try again.';
        } else if (error.message.includes('Please verify your email')) {
          errorMessage = 'Please verify your email address before logging in. Check your inbox for a verification link.';
        } else if (error.message.includes('account is currently inactive')) {
          errorMessage = 'Your account is currently inactive. Please contact support for assistance.';
        } else if (error.message.includes('User not found')) {
          errorMessage = 'No account found with this email address. Please check your email or create a new account.';
        } else {
          errorMessage = error.message;
        }
      }
      
      dispatch(setLoginErrors({ 
        general: errorMessage
      }));
    } finally {
      dispatch(setLoginLoading(false));
    }
  };

  const handleForgotPassword = async (e) => {
    e.preventDefault();
    
    if (!forgotPasswordEmail.trim()) {
      setForgotPasswordMessage('Please enter your email address');
      return;
    }
    
    setForgotPasswordLoading(true);
    setForgotPasswordMessage('');
    
    try {
      await requestPasswordReset(forgotPasswordEmail);
      setForgotPasswordMessage('Password reset link sent to your email');
    } catch (error) {
      setForgotPasswordMessage(error.response?.data?.message || 'Failed to send reset link');
    } finally {
      setForgotPasswordLoading(false);
    }
  };

  if (showForgotPassword) {
    return (
      <div>
        <div className="text-center mb-6">
          <h3 className="text-lg font-semibold text-gray-900">Reset your password</h3>
          <p className="text-sm text-gray-600 mt-1">Enter your email to receive a reset link</p>
        </div>

        <form onSubmit={handleForgotPassword} className="space-y-4">
          <div>
            <input
              type="email"
              value={forgotPasswordEmail}
              onChange={(e) => setForgotPasswordEmail(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-500 focus:border-red-500"
              placeholder="Enter your email"
              required
            />
          </div>

          {forgotPasswordMessage && (
            <div className={`p-3 rounded-md text-sm ${
              forgotPasswordMessage.includes('sent') 
                ? 'bg-green-50 text-green-700' 
                : 'bg-red-50 text-red-700'
            }`}>
              {forgotPasswordMessage}
            </div>
          )}

          <button
            type="submit"
            disabled={forgotPasswordLoading}
            className="w-full bg-red-500 hover:bg-red-600 text-white font-medium py-3 px-4 rounded-md disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
          >
            {forgotPasswordLoading ? (
              <>
                <Loader size="sm" className="mr-2" />
                Sending...
              </>
            ) : (
              'Send Reset Link'
            )}
          </button>

          <button
            type="button"
            onClick={() => setShowForgotPassword(false)}
            className="w-full text-red-500 hover:text-red-600 font-medium py-2"
          >
            Back to Login
          </button>
        </form>
      </div>
    );
  }

  return (
    <div>
      {location.state?.message && (
        <div className="mb-4 p-3 bg-green-50 border border-green-200 text-green-700 rounded-md text-sm">
          {location.state.message}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <input
            type="email"
            name="usernameOrEmail"
            value={formData.usernameOrEmail}
            onChange={handleChange}
            className={`w-full px-4 py-3 border rounded-md focus:ring-2 focus:ring-red-500 focus:border-red-500 ${
              errors.usernameOrEmail ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="Email"
            required
          />
          {errors.usernameOrEmail && (
            <p className="mt-1 text-sm text-red-600">{errors.usernameOrEmail}</p>
          )}
        </div>

        <div>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            className={`w-full px-4 py-3 border rounded-md focus:ring-2 focus:ring-red-500 focus:border-red-500 ${
              errors.password ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="Password"
            required
          />
          {errors.password && (
            <p className="mt-1 text-sm text-red-600">{errors.password}</p>
          )}
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <input
              id="rememberMe"
              name="rememberMe"
              type="checkbox"
              checked={formData.rememberMe}
              onChange={handleChange}
              className="h-4 w-4 text-red-500 focus:ring-red-500 border-gray-300 rounded"
            />
            <label htmlFor="rememberMe" className="ml-2 block text-sm text-gray-700">
              Remember me
            </label>
          </div>
          <button
            type="button"
            onClick={() => setShowForgotPassword(true)}
            className="text-sm text-red-500 hover:text-red-600 font-medium"
          >
            Forgot password?
          </button>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-red-500 hover:bg-red-600 text-white font-medium py-3 px-4 rounded-md disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
        >
          {isLoading ? (
            <>
              <Loader size="sm" className="mr-2" />
              Signing in...
            </>
          ) : (
            'Continue'
          )}
        </button>
      </form>

      {errors.general && (
        <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-md">
          <p className="text-sm text-red-800">{errors.general}</p>
        </div>
      )}
    </div>
  );
};

export default LoginForm;