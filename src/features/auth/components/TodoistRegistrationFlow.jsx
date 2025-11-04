import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { registerUserThunk } from '../store/authThunks';
import { registerUser } from '../api/authApi';

const TodoistRegistrationFlow = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    purpose: '',
    integrations: []
  });
  
  const [purposes, setPurposes] = useState([]);
  const [integrations, setIntegrations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Load purposes and integrations on component mount
  useEffect(() => {
    loadPurposes();
    loadIntegrations();
  }, []);

  const loadPurposes = async () => {
    try {
      const response = await fetch('http://localhost:8082/api/registration/purposes');
      const data = await response.json();
      setPurposes(data);
    } catch (error) {
      console.error('Error loading purposes:', error);
    }
  };

  const loadIntegrations = async () => {
    try {
      const response = await fetch('http://localhost:8082/api/registration/integrations');
      const data = await response.json();
      setIntegrations(data);
    } catch (error) {
      console.error('Error loading integrations:', error);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleIntegrationToggle = (integrationName) => {
    setFormData(prev => ({
      ...prev,
      integrations: prev.integrations.includes(integrationName)
        ? prev.integrations.filter(name => name !== integrationName)
        : [...prev.integrations, integrationName]
    }));
  };

  const handleNext = () => {
    if (currentStep === 1) {
      // Validate basic info
      if (!formData.name || !formData.email || !formData.password) {
        setError('Please fill in all fields');
        return;
      }
    } else if (currentStep === 2) {
      // Validate purpose selection
      if (!formData.purpose) {
        setError('Please select a purpose');
        return;
      }
    }
    setError('');
    setCurrentStep(prev => prev + 1);
  };

  const handleBack = () => {
    setCurrentStep(prev => prev - 1);
    setError('');
  };

  const handleSubmit = async () => {
    setLoading(true);
    setError('');

    try {
      // Step 1: Register user
      const registerResponse = await registerUser({
        name: formData.name,
        email: formData.email,
        password: formData.password
      });

      if (registerResponse.success) {
        // Step 2: Select purpose
        await fetch('http://localhost:8082/api/registration/select-purpose', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            email: formData.email,
            purpose: formData.purpose
          })
        });

        // Step 3: Select integrations
        if (formData.integrations.length > 0) {
          await fetch('http://localhost:8082/api/registration/select-integrations', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              email: formData.email,
              integrations: formData.integrations
            })
          });
        }

        // Navigate to email verification page
        navigate('/registration-success', { 
          state: { email: formData.email, name: formData.name } 
        });
      }
    } catch (error) {
      setError(error.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  const renderStep1 = () => (
    <div className="w-full max-w-sm mx-auto">
      <div className="text-center mb-8">
        <h1 className="text-2xl font-semibold text-gray-900 mb-2">Create your account</h1>
        <p className="text-sm text-gray-600">Start organizing your life with Todoist</p>
      </div>

      <div className="space-y-4">
        <div>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
            placeholder="Full name"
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
          />
        </div>
      </div>

      {error && (
        <div className="mt-3 text-red-600 text-sm text-center">{error}</div>
      )}

      <button
        onClick={handleNext}
        className="w-full mt-6 bg-red-500 hover:bg-red-600 text-white py-3 px-4 rounded-lg text-sm font-medium transition-colors"
      >
        Continue
      </button>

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

  const renderStep2 = () => (
    <div className="w-full max-w-md mx-auto">
      <div className="text-center mb-8">
        <h1 className="text-2xl font-semibold text-gray-900 mb-2">What's your main use case?</h1>
        <p className="text-sm text-gray-600">Help us personalize your experience</p>
      </div>

      <div className="space-y-3">
        {purposes.map((purpose) => (
          <div
            key={purpose.id}
            className={`p-4 border-2 rounded-lg cursor-pointer transition-all duration-200 ${
              formData.purpose === purpose.name
                ? 'border-red-500 bg-red-50'
                : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
            }`}
            onClick={() => setFormData(prev => ({ ...prev, purpose: purpose.name }))}
          >
            <div className="flex items-start">
              <div className={`w-5 h-5 rounded-full border-2 mr-4 mt-0.5 ${
                formData.purpose === purpose.name
                  ? 'border-red-500 bg-red-500'
                  : 'border-gray-300'
              }`}>
                {formData.purpose === purpose.name && (
                  <div className="w-2 h-2 bg-white rounded-full mx-auto mt-0.5"></div>
                )}
              </div>
              <div className="flex-1">
                <h3 className="font-medium text-gray-900 text-sm">{purpose.name}</h3>
                <p className="text-xs text-gray-600 mt-1">{purpose.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {error && (
        <div className="mt-3 text-red-600 text-sm text-center">{error}</div>
      )}

      <div className="flex gap-3 mt-8">
        <button
          onClick={handleBack}
          className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 py-3 px-4 rounded-lg text-sm font-medium transition-colors"
        >
          Back
        </button>
        <button
          onClick={handleNext}
          className="flex-1 bg-red-500 hover:bg-red-600 text-white py-3 px-4 rounded-lg text-sm font-medium transition-colors"
        >
          Continue
        </button>
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="w-full max-w-md mx-auto">
      <div className="text-center mb-8">
        <h1 className="text-2xl font-semibold text-gray-900 mb-2">Connect your tools</h1>
        <p className="text-sm text-gray-600">Choose the apps you use most (optional)</p>
      </div>

      <div className="space-y-3">
        {integrations.map((integration) => (
          <div
            key={integration.id}
            className={`p-4 border-2 rounded-lg cursor-pointer transition-all duration-200 ${
              formData.integrations.includes(integration.name)
                ? 'border-red-500 bg-red-50'
                : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
            }`}
            onClick={() => handleIntegrationToggle(integration.name)}
          >
            <div className="flex items-start">
              <div className={`w-5 h-5 rounded border-2 mr-4 mt-0.5 ${
                formData.integrations.includes(integration.name)
                  ? 'border-red-500 bg-red-500'
                  : 'border-gray-300'
              }`}>
                {formData.integrations.includes(integration.name) && (
                  <div className="w-2 h-2 bg-white rounded-sm mx-auto mt-0.5"></div>
                )}
              </div>
              <div className="flex-1">
                <h3 className="font-medium text-gray-900 text-sm">{integration.name}</h3>
                <p className="text-xs text-gray-600 mt-1">{integration.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {error && (
        <div className="mt-3 text-red-600 text-sm text-center">{error}</div>
      )}

      <div className="flex gap-3 mt-8">
        <button
          onClick={handleBack}
          className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 py-3 px-4 rounded-lg text-sm font-medium transition-colors"
        >
          Back
        </button>
        <button
          onClick={handleSubmit}
          disabled={loading}
          className="flex-1 bg-red-500 hover:bg-red-600 text-white py-3 px-4 rounded-lg text-sm font-medium transition-colors disabled:opacity-50"
        >
          {loading ? 'Creating Account...' : 'Create Account'}
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-white flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      {currentStep === 1 && renderStep1()}
      {currentStep === 2 && renderStep2()}
      {currentStep === 3 && renderStep3()}
    </div>
  );
};

export default TodoistRegistrationFlow;
