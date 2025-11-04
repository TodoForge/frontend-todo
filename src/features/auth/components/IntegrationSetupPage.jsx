import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { fetchIntegrations, selectUserIntegrations } from '../api/authApi';

const IntegrationSetupPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  const [integrations, setIntegrations] = useState([]);
  const [selectedIntegrations, setSelectedIntegrations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const { email, name, purpose } = location.state || {};

  useEffect(() => {
    if (!email) {
      navigate('/register');
      return;
    }
    loadIntegrations();
  }, [email, navigate]);

  const loadIntegrations = async () => {
    try {
      const data = await fetchIntegrations();
      setIntegrations(data);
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

  const handleSkip = () => {
    // Navigate to dashboard
    navigate('/dashboard');
  };

  const handleContinue = async () => {
    setLoading(true);
    setError('');

    try {
      if (selectedIntegrations.length > 0) {
        await selectUserIntegrations(email, selectedIntegrations);
      }

      // Navigate to dashboard
      navigate('/dashboard');
    } catch (error) {
      console.error('Integration setup error:', error);
      
      if (error.response?.data?.message) {
        setError(error.response.data.message);
      } else if (error.message) {
        setError(error.message);
      } else {
        setError('Failed to save integration selections. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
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
                selectedIntegrations.includes(integration.name)
                  ? 'border-red-500 bg-red-50'
                  : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
              }`}
              onClick={() => handleIntegrationToggle(integration.name)}
            >
              <div className="flex items-start">
                <div className={`w-5 h-5 rounded border-2 mr-4 mt-0.5 ${
                  selectedIntegrations.includes(integration.name)
                    ? 'border-red-500 bg-red-500'
                    : 'border-gray-300'
                }`}>
                  {selectedIntegrations.includes(integration.name) && (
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
            onClick={handleSkip}
            className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 py-3 px-4 rounded-lg text-sm font-medium transition-colors"
          >
            Skip
          </button>
          <button
            onClick={handleContinue}
            disabled={loading}
            className="flex-1 bg-red-500 hover:bg-red-600 text-white py-3 px-4 rounded-lg text-sm font-medium transition-colors disabled:opacity-50"
          >
            {loading ? 'Saving...' : 'Continue'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default IntegrationSetupPage;
