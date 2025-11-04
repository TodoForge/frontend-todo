import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { selectUserPurpose, selectUserIntegrations } from '../api/authApi';

const TodoistOnboardingFlow = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedPurpose, setSelectedPurpose] = useState('');
  const [selectedIntegrations, setSelectedIntegrations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const { email, name } = location.state || {};

  const handlePurposeSelect = (purpose) => {
    setSelectedPurpose(purpose);
    setCurrentStep(2);
  };

  const handleIntegrationToggle = (integration) => {
    setSelectedIntegrations(prev => 
      prev.includes(integration)
        ? prev.filter(item => item !== integration)
        : [...prev, integration]
    );
  };

  const handleSkipIntegrations = async () => {
    setLoading(true);
    try {
      console.log('Skipping integrations for user:', email, 'purpose:', selectedPurpose);
      await selectUserPurpose(email, selectedPurpose);
      await selectUserIntegrations(email, []);
      console.log('Setup completed successfully');
      navigate('/dashboard', { 
        state: { message: 'Welcome to Todoist! Your account is now set up.' } 
      });
    } catch (error) {
      console.error('Setup failed:', error);
      setError('Failed to save preferences');
    } finally {
      setLoading(false);
    }
  };

  const handleCompleteSetup = async () => {
    setLoading(true);
    try {
      console.log('Completing setup for user:', email, 'purpose:', selectedPurpose, 'integrations:', selectedIntegrations);
      await selectUserPurpose(email, selectedPurpose);
      await selectUserIntegrations(email, selectedIntegrations);
      console.log('Setup completed successfully');
      navigate('/dashboard', { 
        state: { message: 'Welcome to Todoist! Your account is now fully set up.' } 
      });
    } catch (error) {
      console.error('Setup failed:', error);
      setError('Failed to save preferences');
    } finally {
      setLoading(false);
    }
  };

  // Step 1: Purpose Selection
  if (currentStep === 1) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="w-full max-w-md mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-2xl font-semibold text-gray-900 mb-2">What's your main use case?</h1>
            <p className="text-sm text-gray-600">Help us personalize your experience</p>
          </div>

          <div className="space-y-3">
            {/* Personal */}
            <button
              onClick={() => handlePurposeSelect('PERSONAL')}
              className="w-full p-4 border-2 rounded-lg text-left transition-all duration-200 border-gray-200 hover:border-gray-300 hover:bg-gray-50"
            >
              <div className="flex items-start">
                <div className="w-5 h-5 rounded-full border-2 mr-4 mt-0.5 border-gray-300">
                </div>
                <div className="flex-1">
                  <h3 className="font-medium text-gray-900 text-sm">Personal</h3>
                  <p className="text-xs text-gray-600 mt-1">Individual productivity and personal tasks</p>
                </div>
              </div>
            </button>

            {/* Company */}
            <button
              onClick={() => handlePurposeSelect('COMPANY')}
              className="w-full p-4 border-2 rounded-lg text-left transition-all duration-200 border-gray-200 hover:border-gray-300 hover:bg-gray-50"
            >
              <div className="flex items-start">
                <div className="w-5 h-5 rounded-full border-2 mr-4 mt-0.5 border-gray-300">
                </div>
                <div className="flex-1">
                  <h3 className="font-medium text-gray-900 text-sm">Company</h3>
                  <p className="text-xs text-gray-600 mt-1">Company-wide team collaboration and management</p>
                </div>
              </div>
            </button>

            {/* Collaboration */}
            <button
              onClick={() => handlePurposeSelect('WORK')}
              className="w-full p-4 border-2 rounded-lg text-left transition-all duration-200 border-gray-200 hover:border-gray-300 hover:bg-gray-50"
            >
              <div className="flex items-start">
                <div className="w-5 h-5 rounded-full border-2 mr-4 mt-0.5 border-gray-300">
                </div>
                <div className="flex-1">
                  <h3 className="font-medium text-gray-900 text-sm">Collaboration</h3>
                  <p className="text-xs text-gray-600 mt-1">Work and professional team collaboration</p>
                </div>
              </div>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Step 2: Integration Setup
  if (currentStep === 2) {
    const integrations = [
      { name: 'GOOGLE_CALENDAR', title: 'Google Calendar', description: 'Sync your tasks with Google Calendar' },
      { name: 'OUTLOOK', title: 'Microsoft Outlook', description: 'Connect with Outlook calendar and email' },
      { name: 'SLACK', title: 'Slack', description: 'Get task notifications in Slack' },
      { name: 'TEAMS', title: 'Microsoft Teams', description: 'Integrate with Teams for collaboration' }
    ];

    return (
      <div className="min-h-screen bg-white flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="w-full max-w-md mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-2xl font-semibold text-gray-900 mb-2">Connect your favorite apps</h1>
            <p className="text-sm text-gray-600">Sync your tasks with the tools you already use</p>
          </div>

          <div className="space-y-3 mb-8">
            {integrations.map((integration) => (
              <div
                key={integration.name}
                className={`p-4 border-2 rounded-lg cursor-pointer transition-all duration-200 ${
                  selectedIntegrations.includes(integration.name)
                    ? 'border-red-500 bg-red-50'
                    : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                }`}
                onClick={() => handleIntegrationToggle(integration.name)}
              >
                <div className="flex items-start">
                  <div className={`w-5 h-5 rounded-full border-2 mr-4 mt-0.5 ${
                    selectedIntegrations.includes(integration.name)
                      ? 'border-red-500 bg-red-500'
                      : 'border-gray-300'
                  }`}>
                    {selectedIntegrations.includes(integration.name) && (
                      <div className="w-2 h-2 bg-white rounded-full mx-auto mt-0.5"></div>
                    )}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-medium text-gray-900 text-sm">{integration.title}</h3>
                    <p className="text-xs text-gray-600 mt-1">{integration.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded-md text-sm">
              {error}
            </div>
          )}

          <div className="space-y-3">
            <button
              onClick={handleCompleteSetup}
              disabled={loading}
              className="w-full bg-red-500 hover:bg-red-600 text-white py-3 px-4 rounded-lg text-sm font-medium transition-colors disabled:opacity-50"
            >
              {loading ? 'Setting up...' : 'Continue'}
            </button>
            
            <button
              onClick={handleSkipIntegrations}
              disabled={loading}
              className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 py-3 px-4 rounded-lg text-sm font-medium transition-colors disabled:opacity-50"
            >
              Skip for now
            </button>
          </div>
        </div>
      </div>
    );
  }

  return null;
};

export default TodoistOnboardingFlow;
