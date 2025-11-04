import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { 
  setRegisterFormData, 
  setRegisterErrors, 
  clearRegisterErrors, 
  setRegisterLoading 
} from '../store/authSlice';
import { registerUserThunk } from '../store/authThunks';
import Loader from '../../../components/UI/Loader/Loader';

const RegisterForm = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { registerForm } = useSelector((state) => state.auth);
  const { formData, errors, isLoading } = registerForm;
  
  const [currentStep, setCurrentStep] = useState(1); // 1: Basic info, 2: Integrations, 3: Complete
  const [selectedIntegrations, setSelectedIntegrations] = useState([]);

  // Todoist-style integrations
  const integrations = [
    { id: 'google-calendar', name: 'Google Calendar', icon: '📅', description: 'Sync your tasks with Google Calendar' },
    { id: 'outlook', name: 'Microsoft Outlook', icon: '📧', description: 'Connect with Outlook for email integration' },
    { id: 'slack', name: 'Slack', icon: '💬', description: 'Get task notifications in Slack channels' },
    { id: 'github', name: 'GitHub', icon: '🐙', description: 'Link tasks to GitHub issues and pull requests' },
    { id: 'trello', name: 'Trello', icon: '📋', description: 'Import your Trello boards and cards' },
    { id: 'asana', name: 'Asana', icon: '✅', description: 'Sync projects and tasks with Asana' }
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    dispatch(setRegisterFormData({ [name]: value }));
    
    if (errors[name]) {
      dispatch(clearRegisterErrors());
    }
  };

  const handleIntegrationToggle = (integrationId) => {
    setSelectedIntegrations(prev => 
      prev.includes(integrationId) 
        ? prev.filter(id => id !== integrationId)
        : [...prev, integrationId]
    );
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.fullName?.trim()) {
      newErrors.fullName = 'Name is required';
    }
    
    if (!formData.email?.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    }
    
    dispatch(setRegisterErrors(newErrors));
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (currentStep === 1) {
      if (!validateForm()) {
        return;
      }
      setCurrentStep(2);
      return;
    }
    
    if (currentStep === 2) {
      setCurrentStep(3);
      return;
    }
    
    // Final step - register
    dispatch(setRegisterLoading(true));
    
    try {
      const submitData = {
        fullName: formData.fullName,
        email: formData.email,
        password: formData.password,
        integrations: selectedIntegrations
      };
      
      const response = await dispatch(registerUserThunk(submitData)).unwrap();
      navigate('/registration-success', {
        state: { 
          email: formData.email,
          message: 'Registration successful! Please check your email to verify your account.'
        } 
      });
    } catch (error) {
      console.error('Registration error:', error);
      dispatch(setRegisterErrors({
        general: error.message || 'Registration failed. Please try again.' 
      }));
    } finally {
      dispatch(setRegisterLoading(false));
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  // Step 1: Basic Information (Todoist-style minimal)
  if (currentStep === 1) {
    return (
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
            <input
            type="text"
              name="fullName"
            value={formData.fullName || ''}
              onChange={handleChange}
            className={`w-full px-4 py-3 border rounded-md focus:ring-2 focus:ring-red-500 focus:border-red-500 ${
              errors.fullName ? 'border-red-500' : 'border-gray-300'
              }`}
            placeholder="Full name"
            required
            />
            {errors.fullName && (
            <p className="mt-1 text-sm text-red-600">{errors.fullName}</p>
            )}
        </div>

          <div>
              <input
            type="email"
                name="email"
            value={formData.email || ''}
                onChange={handleChange}
            className={`w-full px-4 py-3 border rounded-md focus:ring-2 focus:ring-red-500 focus:border-red-500 ${
              errors.email ? 'border-red-500' : 'border-gray-300'
                }`}
            placeholder="Email"
            required
              />
              {errors.email && (
            <p className="mt-1 text-sm text-red-600">{errors.email}</p>
              )}
          </div>

          <div>
              <input
            type="password"
            name="password"
            value={formData.password || ''}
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

        <button
          type="submit"
          className="w-full bg-red-500 hover:bg-red-600 text-white font-medium py-3 px-4 rounded-md"
        >
          Continue
        </button>

        {errors.general && (
          <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-md">
            <p className="text-sm text-red-800">{errors.general}</p>
          </div>
        )}
      </form>
    );
  }

  // Step 2: Integration Selection (Todoist-style)
  if (currentStep === 2) {
    return (
          <div>
        <div className="text-center mb-6">
          <h3 className="text-lg font-semibold text-gray-900">Connect your favorite tools</h3>
          <p className="text-sm text-gray-600 mt-1">Choose the apps you use to get the most out of Todoist</p>
        </div>

        <div className="space-y-3 mb-6">
          {integrations.map((integration) => (
            <div
              key={integration.id}
              onClick={() => handleIntegrationToggle(integration.id)}
              className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                selectedIntegrations.includes(integration.id)
                  ? 'border-red-500 bg-red-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center space-x-3">
                <div className="text-2xl">{integration.icon}</div>
                <div className="flex-1">
                  <h4 className="font-medium text-gray-900">{integration.name}</h4>
                  <p className="text-sm text-gray-600">{integration.description}</p>
                </div>
                <div className={`w-5 h-5 rounded border-2 flex items-center justify-center ${
                  selectedIntegrations.includes(integration.id)
                    ? 'border-red-500 bg-red-500'
                    : 'border-gray-300'
                }`}>
                  {selectedIntegrations.includes(integration.id) && (
                    <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                    </svg>
              )}
            </div>
          </div>
            </div>
          ))}
        </div>

        <div className="flex space-x-3">
          <button
            type="button"
            onClick={handleBack}
            className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-3 px-4 rounded-md"
          >
            Back
          </button>
          <button
            type="button"
            onClick={handleSubmit}
            className="flex-1 bg-red-500 hover:bg-red-600 text-white font-medium py-3 px-4 rounded-md"
          >
            Continue
          </button>
        </div>
    </div>
  );
  }

  // Step 3: Review & Create (Todoist-style)
  if (currentStep === 3) {
    return (
            <div>
        <div className="text-center mb-6">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-green-500" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-gray-900">Almost done!</h3>
          <p className="text-sm text-gray-600 mt-1">Review your information and create your account</p>
        </div>

        <div className="bg-gray-50 rounded-lg p-4 mb-6">
          <div className="space-y-2 text-sm">
            <div><strong>Name:</strong> {formData.fullName}</div>
            <div><strong>Email:</strong> {formData.email}</div>
            <div><strong>Integrations:</strong> {selectedIntegrations.length} selected</div>
          </div>
        </div>

        <div className="flex space-x-3">
          <button
          type="button"
          onClick={handleBack}
            className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-3 px-4 rounded-md"
        >
          Back
          </button>
          <button
          type="submit"
            onClick={handleSubmit}
          disabled={isLoading}
            className="flex-1 bg-red-500 hover:bg-red-600 text-white font-medium py-3 px-4 rounded-md disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
        >
          {isLoading ? (
              <>
              <Loader size="sm" className="mr-2" />
                Creating account...
              </>
            ) : (
              'Create account'
            )}
          </button>
    </div>

        {errors.general && (
          <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-md">
            <p className="text-sm text-red-800">{errors.general}</p>
          </div>
        )}
    </div>
  );
  }

  return null;
};

export default RegisterForm;