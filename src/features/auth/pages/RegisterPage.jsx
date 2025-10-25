import React from 'react';
import { Link } from 'react-router-dom';
import RegisterForm from '../components/RegisterForm';

const RegisterPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-8">
      <div className="w-full max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2">
          {/* Left Side - Register Form Card */}
          <div className="bg-white rounded-tl-lg rounded-bl-lg shadow-[0_0_25px_rgba(0,0,0,0.25),0_0_50px_rgba(0,0,0,0.15)] py-8 px-4">
            <div className="max-w-lg mx-auto">
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-gray-900">Create your account</h2>
                <p className="mt-2 text-sm text-gray-500">
                  Already a member?{' '}
                  <Link to="/login" className="font-semibold text-indigo-600 hover:text-indigo-500">
                    Sign in to your account
                  </Link>
                </p>
              </div>

              <div className="mt-8">
                <RegisterForm />
              </div>
            </div>
          </div>

          {/* Right Side - Image Card */}
          <div className="bg-white rounded-tr-lg rounded-br-lg shadow-[0_0_25px_rgba(0,0,0,0.25),0_0_50px_rgba(0,0,0,0.15)] overflow-hidden">
            <img
              alt=""
              src="https://images.unsplash.com/photo-1496917756835-20cb06e75b4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=1908&q=80"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;