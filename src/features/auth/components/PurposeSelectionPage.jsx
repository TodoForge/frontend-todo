import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { selectUserPurpose } from '../api/authApi';

const PurposeSelectionPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  const [selectedPurpose, setSelectedPurpose] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const { email, name } = location.state || {};

  const handlePurposeSelect = (purposeName) => {
    setSelectedPurpose(purposeName);
  };

  const handleContinue = async () => {
    if (!selectedPurpose) {
      setError('Please select a purpose');
      return;
    }

    setLoading(true);
    setError('');

    try {
      await selectUserPurpose(email, selectedPurpose);

      // Navigate to purpose-specific integration setup
      if (selectedPurpose === 'PERSONAL') {
        navigate('/personal-integration-setup', { 
          state: { email, name, purpose: selectedPurpose } 
        });
      } else if (selectedPurpose === 'WORK') {
        navigate('/work-integration-setup', { 
          state: { email, name, purpose: selectedPurpose } 
        });
      } else if (selectedPurpose === 'COMPANY') {
        navigate('/company-integration-setup', { 
          state: { email, name, purpose: selectedPurpose } 
        });
      }
    } catch (error) {
      console.error('Purpose selection error:', error);
      
      if (error.response?.data?.message) {
        setError(error.response.data.message);
      } else if (error.message) {
        setError(error.message);
      } else {
        setError('Failed to save purpose selection. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-md mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-semibold text-gray-900 mb-2">What's your main use case?</h1>
          <p className="text-sm text-gray-600">Help us personalize your experience</p>
        </div>

        <div className="space-y-3">
          {/* Personal Button */}
          <button
            onClick={() => handlePurposeSelect('PERSONAL')}
            className={`w-full p-4 border-2 rounded-lg text-left transition-all duration-200 ${
              selectedPurpose === 'PERSONAL'
                ? 'border-red-500 bg-red-50'
                : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
            }`}
          >
            <div className="flex items-start">
              <div className={`w-5 h-5 rounded-full border-2 mr-4 mt-0.5 ${
                selectedPurpose === 'PERSONAL'
                  ? 'border-red-500 bg-red-500'
                  : 'border-gray-300'
              }`}>
                {selectedPurpose === 'PERSONAL' && (
                  <div className="w-2 h-2 bg-white rounded-full mx-auto mt-0.5"></div>
                )}
              </div>
              <div className="flex-1">
                <h3 className="font-medium text-gray-900 text-sm">Personal</h3>
                <p className="text-xs text-gray-600 mt-1">Individual productivity and personal tasks</p>
              </div>
            </div>
          </button>

          {/* Company Button */}
          <button
            onClick={() => handlePurposeSelect('COMPANY')}
            className={`w-full p-4 border-2 rounded-lg text-left transition-all duration-200 ${
              selectedPurpose === 'COMPANY'
                ? 'border-red-500 bg-red-50'
                : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
            }`}
          >
            <div className="flex items-start">
              <div className={`w-5 h-5 rounded-full border-2 mr-4 mt-0.5 ${
                selectedPurpose === 'COMPANY'
                  ? 'border-red-500 bg-red-500'
                  : 'border-gray-300'
              }`}>
                {selectedPurpose === 'COMPANY' && (
                  <div className="w-2 h-2 bg-white rounded-full mx-auto mt-0.5"></div>
                )}
              </div>
              <div className="flex-1">
                <h3 className="font-medium text-gray-900 text-sm">Company</h3>
                <p className="text-xs text-gray-600 mt-1">Company-wide team collaboration and management</p>
              </div>
            </div>
          </button>

          {/* Collaboration Button (WORK) */}
          <button
            onClick={() => handlePurposeSelect('WORK')}
            className={`w-full p-4 border-2 rounded-lg text-left transition-all duration-200 ${
              selectedPurpose === 'WORK'
                ? 'border-red-500 bg-red-50'
                : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
            }`}
          >
            <div className="flex items-start">
              <div className={`w-5 h-5 rounded-full border-2 mr-4 mt-0.5 ${
                selectedPurpose === 'WORK'
                  ? 'border-red-500 bg-red-500'
                  : 'border-gray-300'
              }`}>
                {selectedPurpose === 'WORK' && (
                  <div className="w-2 h-2 bg-white rounded-full mx-auto mt-0.5"></div>
                )}
              </div>
              <div className="flex-1">
                <h3 className="font-medium text-gray-900 text-sm">Collaboration</h3>
                <p className="text-xs text-gray-600 mt-1">Work and professional team collaboration</p>
              </div>
            </div>
          </button>
        </div>

        {error && (
          <div className="mt-3 text-red-600 text-sm text-center">{error}</div>
        )}

        <button
          onClick={handleContinue}
          disabled={loading || !selectedPurpose}
          className="w-full mt-8 bg-red-500 hover:bg-red-600 text-white py-3 px-4 rounded-lg text-sm font-medium transition-colors disabled:opacity-50"
        >
          {loading ? 'Saving...' : 'Continue'}
        </button>
      </div>
    </div>
  );
};

export default PurposeSelectionPage;
