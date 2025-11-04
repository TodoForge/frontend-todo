import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { fetchIntegrations, selectUserIntegrations } from '../api/authApi';

const WorkIntegrationSetup = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { email, name } = location.state || {};
  
  const [integrations, setIntegrations] = useState([]);
  const [selectedIntegrations, setSelectedIntegrations] = useState([]);
  const [workDetails, setWorkDetails] = useState({
    workEmail: '',
    department: '',
    workLocation: '',
    jobTitle: ''
  });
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

  const handleWorkDetailsChange = (e) => {
    const { name, value } = e.target;
    setWorkDetails(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleContinue = async () => {
    setLoading(true);
    setError('');

    try {
      // Save integration selections
      await selectUserIntegrations(email, selectedIntegrations);
      
      // TODO: Save work details to backend
      // For now, just navigate to dashboard
      
      navigate('/dashboard', { 
        state: { message: 'Welcome to Todoist! Your work account is now fully set up.' } 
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
      <div className="w-full max-w-4xl">
        <div className="bg-white rounded-lg shadow-lg p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              Set up your work account
            </h1>
            <p className="text-gray-600 text-lg">
              Connect your work tools and customize your experience
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Work Details */}
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Work Information</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Work Email
                  </label>
                  <input
                    type="email"
                    name="workEmail"
                    value={workDetails.workEmail}
                    onChange={handleWorkDetailsChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                    placeholder="your.email@company.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Department
                  </label>
                  <input
                    type="text"
                    name="department"
                    value={workDetails.department}
                    onChange={handleWorkDetailsChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                    placeholder="e.g., Engineering, Marketing, Sales"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Job Title
                  </label>
                  <input
                    type="text"
                    name="jobTitle"
                    value={workDetails.jobTitle}
                    onChange={handleWorkDetailsChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                    placeholder="e.g., Software Engineer, Project Manager"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Work Location
                  </label>
                  <input
                    type="text"
                    name="workLocation"
                    value={workDetails.workLocation}
                    onChange={handleWorkDetailsChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                    placeholder="e.g., New York, Remote, San Francisco"
                  />
                </div>
              </div>
            </div>

            {/* Integration Options */}
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Connect your work tools</h2>
              <div className="space-y-4">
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
                        <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                          <svg className="w-5 h-5 text-gray-600" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                          </svg>
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900">{integration.name.replace('_', ' ')}</h3>
                          <p className="text-sm text-gray-600">{integration.description}</p>
                        </div>
                      </div>
                      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                        selectedIntegrations.includes(integration.name)
                          ? 'border-red-500 bg-red-500'
                          : 'border-gray-300'
                      }`}>
                        {selectedIntegrations.includes(integration.name) && (
                          <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                          </svg>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {error && (
            <div className="mt-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded-md">
              {error}
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex space-x-4 mt-8">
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
              {loading ? 'Saving...' : 'Complete Setup'}
            </button>
          </div>

          {/* Help Text */}
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-500">
              You can always update your work information and add more integrations later
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WorkIntegrationSetup;
