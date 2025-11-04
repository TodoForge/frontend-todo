import React from 'react';
import { Link } from 'react-router-dom';
import TodoistSignupFlow from '../components/TodoistSignupFlow';

const RegisterPage = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-red-500 rounded flex items-center justify-center">
            <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
            </svg>
          </div>
          <span className="text-xl font-semibold text-gray-900">Todoist</span>
        </div>
        <div className="flex items-center space-x-6">
          <button className="text-gray-600 hover:text-gray-900 text-sm font-medium">
            Features
          </button>
          <button className="text-gray-600 hover:text-gray-900 text-sm font-medium">
            Templates
          </button>
          <button className="text-gray-600 hover:text-gray-900 text-sm font-medium">
            Pricing
          </button>
          <Link to="/login" className="text-gray-600 hover:text-gray-900 text-sm font-medium">
            Log in
          </Link>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex min-h-[calc(100vh-80px)]">
        {/* Left Side - Hero Section */}
        <div className="flex-1 bg-gradient-to-br from-red-50 to-orange-50 flex items-center justify-center p-12">
          <div className="max-w-lg text-center">
            <h1 className="text-5xl font-bold text-gray-900 mb-6 leading-tight">
              Organize your work and life, finally.
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Become focused, organized, and calm with Todoist. The world's #1 task manager and to-do list app.
            </p>
            <div className="flex items-center justify-center space-x-12 text-sm text-gray-500">
              <div className="flex items-center">
                <svg className="w-5 h-5 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                </svg>
                30M+ users
              </div>
              <div className="flex items-center">
                <svg className="w-5 h-5 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                </svg>
                Free forever
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Registration Form */}
        <div className="w-96 bg-white flex items-center justify-center p-8">
          <div className="w-full">
            <TodoistSignupFlow />
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;