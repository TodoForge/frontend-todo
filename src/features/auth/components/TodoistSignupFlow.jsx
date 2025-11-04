import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { registerUser } from '../api/authApi';

const TodoistSignupFlow = () => {
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phoneNumber: ''
  });
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    
    // Only allow digits for phone number
    if (name === 'phoneNumber') {
      const numericValue = value.replace(/\D/g, ''); // Remove non-digits
      setFormData(prev => ({
        ...prev,
        [name]: numericValue
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  const validateForm = () => {
    // Clear previous errors
    setError('');

    // Validate name
    if (!formData.name.trim()) {
      setError('Please enter your full name');
      return false;
    }
    if (formData.name.trim().length < 2) {
      setError('Name must be at least 2 characters long');
      return false;
    }

    // Validate email
    if (!formData.email.trim()) {
      setError('Please enter your email address');
      return false;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setError('Please enter a valid email address');
      return false;
    }

    // Validate password
    if (!formData.password) {
      setError('Please enter a password');
      return false;
    }
    if (formData.password.length < 8) {
      setError('Password must be at least 8 characters long');
      return false;
    }

    // Validate phone number
    if (!formData.phoneNumber) {
      setError('Please enter your phone number');
      return false;
    }
    if (formData.phoneNumber.length !== 10) {
      setError('Phone number must be exactly 10 digits');
      return false;
    }
    if (!/^\d{10}$/.test(formData.phoneNumber)) {
      setError('Phone number must contain only digits');
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate form before submission
    if (!validateForm()) {
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await registerUser({
        name: formData.name.trim(),
        email: formData.email.trim().toLowerCase(),
        password: formData.password,
        phoneNumber: formData.phoneNumber
      });

      if (response.message && response.message.includes('Registration successful')) {
        // Navigate to email verification page
        navigate('/registration-success', { 
          state: { email: formData.email, name: formData.name } 
        });
      } else {
        setError('Registration failed. Please try again.');
      }
    } catch (error) {
      // Handle specific error messages from backend
      if (error.response?.data?.message) {
        const errorMessage = error.response.data.message;
        if (errorMessage.includes('Email already exists')) {
          setError('An account with this email already exists. Please use a different email or try logging in.');
        } else if (errorMessage.includes('Phone number already exists')) {
          setError('An account with this phone number already exists. Please use a different phone number.');
        } else if (errorMessage.includes('Username already exists')) {
          setError('Username is already taken. Please try again.');
        } else if (errorMessage.includes('Invalid email format')) {
          setError('Please enter a valid email address');
        } else if (errorMessage.includes('Password must be at least 8 characters')) {
          setError('Password must be at least 8 characters long');
        } else if (errorMessage.includes('Phone number must be exactly 10 digits')) {
          setError('Phone number must be exactly 10 digits');
        } else {
          setError(errorMessage);
        }
      } else if (error.message) {
        setError(error.message);
      } else {
        setError('Registration failed. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-sm mx-auto">
      <div className="text-center mb-8">
        <h1 className="text-2xl font-semibold text-gray-900 mb-2">Create your account</h1>
        <p className="text-sm text-gray-600">Start organizing your life with Todoist</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
            placeholder="Full name"
            required
          />
        </div>

        <div>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
            placeholder="Email"
            required
          />
        </div>

        <div>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleInputChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
            placeholder="Password"
            required
          />
        </div>

        <div>
          <input
            type="tel"
            name="phoneNumber"
            value={formData.phoneNumber}
            onChange={handleInputChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
            placeholder="Phone Number (10 digits)"
            maxLength="10"
            pattern="[0-9]{10}"
            required
          />
        </div>

        {error && (
          <div className="text-red-600 text-sm text-center">{error}</div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full mt-6 bg-red-500 hover:bg-red-600 text-white py-3 px-4 rounded-lg text-sm font-medium transition-colors disabled:opacity-50"
        >
          {loading ? 'Creating Account...' : 'Create Account'}
        </button>
      </form>

      <div className="mt-4 text-center">
        <p className="text-xs text-gray-500">
          By signing up, you agree to our{' '}
          <a href="#" className="text-red-500 hover:underline">Terms of Service</a>
          {' '}and{' '}
          <a href="#" className="text-red-500 hover:underline">Privacy Policy</a>
        </p>
      </div>
    </div>
  );
};

export default TodoistSignupFlow;
