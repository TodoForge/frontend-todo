import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { fetchIntegrations, selectUserIntegrations } from '../api/authApi';

const PersonalIntegrationSetup = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { email, name } = location.state || {};
  
  const [integrations, setIntegrations] = useState([]);
  const [selectedIntegrations, setSelectedIntegrations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    loadIntegrations();
  }, []);

  const loadIntegrations = async () => {
    try {
      const response = await fetchIntegrations();
      setIntegrations(response);
    } catch (error) {
      console.error('Error loading integrations:', error);
    }
  };

  const handleIntegrationToggle = (integrationName) => {
    setSelectedIntegrations(prev => 
      prev.includes(integrationName)
        ? prev.filter(name => name !== integrationName)
        : [...prev, integrationName]
    );
  };

  const handleContinue = async () => {
    setLoading(true);
    setError('');

    try {
      // Save integration selections
      await selectUserIntegrations(email, selectedIntegrations);
      
      // Mark setup as completed and navigate to dashboard
      navigate('/dashboard', { 
        state: { message: 'Welcome to Todoist! Your account is now fully set up.' } 
      });
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to save preferences');
    } finally {
      setLoading(false);
    }
  };

  const handleSkip = () => {
    navigate('/dashboard', { 
      state: { message: 'Welcome to Todoist! You can add integrations later.' } 
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-8">
      <div className="w-full max-w-2xl">
        <div className="bg-white rounded-lg shadow-lg p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              Connect your favorite apps
            </h1>
            <p className="text-gray-600 text-lg">
              Sync your tasks with the tools you already use
            </p>
          </div>

          {/* Integration Options */}
          <div className="space-y-4 mb-8">
            {integrations.map((integration) => (
              <div
                key={integration.id}
                className={`border-2 rounded-lg p-4 cursor-pointer transition-all ${
                  selectedIntegrations.includes(integration.name)
                    ? 'border-red-500 bg-red-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
                onClick={() => handleIntegrationToggle(integration.name)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                      <svg className="w-6 h-6 text-gray-600" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{integration.name.replace('_', ' ')}</h3>
                      <p className="text-sm text-gray-600">{integration.description}</p>
                    </div>
                  </div>
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                    selectedIntegrations.includes(integration.name)
                      ? 'border-red-500 bg-red-500'
                      : 'border-gray-300'
                  }`}>
                    {selectedIntegrations.includes(integration.name) && (
                      <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                      </svg>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded-md">
              {error}
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex space-x-4">
            <button
              onClick={handleSkip}
              className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 py-3 px-6 rounded-lg font-medium transition-colors"
            >
              Skip for now
            </button>
            <button
              onClick={handleContinue}
              disabled={loading}
              className="flex-1 bg-red-500 hover:bg-red-600 text-white py-3 px-6 rounded-lg font-medium transition-colors disabled:opacity-50"
            >
              {loading ? 'Saving...' : 'Continue'}
            </button>
          </div>

          {/* Help Text */}
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-500">
              You can always connect more apps later in your settings
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PersonalIntegrationSetup;
