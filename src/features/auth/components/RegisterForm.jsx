import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';
import { 
  setRegisterFormData, 
  setRegisterErrors, 
  clearRegisterErrors, 
  setRegisterLoading, 
  setRegisterCurrentStep 
} from '../store/authSlice';
import { registerUserThunk } from '../store/authThunks';
import Button from '../../../components/UI/Button/Button';
import Input from '../../../components/UI/Input/Input';
import Loader from '../../../components/UI/Loader/Loader';

const RegisterForm = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { registerForm } = useSelector((state) => state.auth);
  const { formData, errors, isLoading, currentStep } = registerForm;

  const handleChange = (e) => {
    const { name, value } = e.target;
    dispatch(setRegisterFormData({ [name]: value }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      dispatch(clearRegisterErrors());
    }
  };

  const validateStep1 = () => {
    const newErrors = {};
    
    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    } else if (formData.fullName.length > 150) {
      newErrors.fullName = 'Name must be less than 150 characters';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    } else if (formData.email.length > 150) {
      newErrors.email = 'Email must be less than 150 characters';
    }
    
    if (!formData.phoneNumber.trim()) {
      newErrors.phoneNumber = 'Phone number is required';
    } else if (!/^\d{10}$/.test(formData.phoneNumber)) {
      newErrors.phoneNumber = 'Phone number must be exactly 10 digits';
    }
    
    if (!formData.username.trim()) {
      newErrors.username = 'Username is required';
    } else if (formData.username.length < 8 || formData.username.length > 15) {
      newErrors.username = 'Username must be 8-15 characters';
    }
    
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    }
    
    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    
    if (!formData.dateOfBirth) {
      newErrors.dateOfBirth = 'Date of birth is required';
    } else {
      const birthDate = new Date(formData.dateOfBirth);
      const today = new Date();
      const age = today.getFullYear() - birthDate.getFullYear();
      if (age < 13) {
        newErrors.dateOfBirth = 'You must be at least 13 years old';
      }
    }
    
    dispatch(setRegisterErrors(newErrors));
    return Object.keys(newErrors).length === 0;
  };

  const validateStep2 = () => {
    const newErrors = {};
    
    if (formData.purpose === 'WORK' || formData.purpose === 'COMPANY') {
      if (!formData.department.trim()) {
        newErrors.department = 'Department is required for work/company purpose';
      }
      
      if (!formData.workEmail.trim()) {
        newErrors.workEmail = 'Work email is required for work/company purpose';
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.workEmail)) {
        newErrors.workEmail = 'Please enter a valid work email';
      }
      
      if (!formData.workLocation.trim()) {
        newErrors.workLocation = 'Work location is required for work/company purpose';
      }
    }
    
    if (formData.purpose === 'COMPANY') {
      if (!formData.companyName.trim()) {
        newErrors.companyName = 'Company name is required for company purpose';
      }
      
      if (!formData.industry.trim()) {
        newErrors.industry = 'Industry is required for company purpose';
      }
      
      if (!formData.numberOfEmployees) {
        newErrors.numberOfEmployees = 'Number of employees is required for company purpose';
      } else if (isNaN(formData.numberOfEmployees) || formData.numberOfEmployees < 1) {
        newErrors.numberOfEmployees = 'Please enter a valid number of employees';
      }
      
      if (!formData.companyAddress.trim()) {
        newErrors.companyAddress = 'Company address is required for company purpose';
      }
      
      if (!formData.roleInCompany.trim()) {
        newErrors.roleInCompany = 'Your role in company is required for company purpose';
      }
    }
    
    dispatch(setRegisterErrors(newErrors));
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep1()) {
      // If purpose is PERSONAL, skip to registration directly
      if (formData.purpose === 'PERSONAL') {
        handleSubmit();
      } else {
        // For WORK or COMPANY, go to step 2
        dispatch(setRegisterCurrentStep(2));
      }
    }
  };

  const handleBack = () => {
    dispatch(setRegisterCurrentStep(1));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateStep2()) return;
    
    dispatch(setRegisterLoading(true));
    try {
      // Prepare data for backend
      const submitData = {
        fullName: formData.fullName,
        email: formData.email,
        phoneNumber: formData.phoneNumber,
        username: formData.username,
        password: formData.password,
        dateOfBirth: formData.dateOfBirth,
        purpose: formData.purpose,
        department: formData.department || null,
        workEmail: formData.workEmail || null,
        workLocation: formData.workLocation || null,
        companyName: formData.companyName || null,
        companyWebsite: formData.companyWebsite || null,
        industry: formData.industry || null,
        numberOfEmployees: formData.numberOfEmployees ? parseInt(formData.numberOfEmployees) : null,
        companyAddress: formData.companyAddress || null,
        roleInCompany: formData.roleInCompany || null
      };
      
      await dispatch(registerUserThunk(submitData)).unwrap();
      navigate('/login', { 
        state: { 
          message: 'Registration successful! Please sign in to continue.' 
        } 
      });
    } catch (error) {
      dispatch(setRegisterErrors({
        submit: error || 'Registration failed. Please try again.'
      }));
    } finally {
      dispatch(setRegisterLoading(false));
    }
  };

  const renderStep1 = () => (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-4">
        {/* Full Name - Full width */}
        <div>
          <label htmlFor="fullName" className="block text-sm/6 font-medium text-gray-900">
            Full Name
          </label>
          <div className="mt-2">
            <input
              id="fullName"
              name="fullName"
              type="text"
              required
              value={formData.fullName}
              onChange={handleChange}
              className={`block w-full rounded-md bg-white px-4 py-3 text-base text-gray-900 border border-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6 ${
                errors.fullName ? 'border-red-300' : ''
              }`}
              placeholder="Enter your full name"
            />
            {errors.fullName && (
              <p className="mt-2 text-sm text-red-600">{errors.fullName}</p>
            )}
          </div>
        </div>

        {/* Email and Phone Number - 2 columns */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div>
            <label htmlFor="email" className="block text-sm/6 font-medium text-gray-900">
              Email Address
            </label>
            <div className="mt-2">
              <input
                id="email"
                name="email"
                type="email"
                required
                value={formData.email}
                onChange={handleChange}
                className={`block w-full rounded-md bg-white px-4 py-3 text-base text-gray-900 border border-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6 ${
                  errors.email ? 'border-red-300' : ''
                }`}
                placeholder="Enter your email"
              />
              {errors.email && (
                <p className="mt-2 text-sm text-red-600">{errors.email}</p>
              )}
            </div>
          </div>

          <div>
            <label htmlFor="phoneNumber" className="block text-sm/6 font-medium text-gray-900">
              Phone Number
            </label>
            <div className="mt-2">
              <input
                id="phoneNumber"
                name="phoneNumber"
                type="tel"
                required
                value={formData.phoneNumber}
                onChange={handleChange}
                className={`block w-full rounded-md bg-white px-4 py-3 text-base text-gray-900 border border-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6 ${
                  errors.phoneNumber ? 'border-red-300' : ''
                }`}
                placeholder="10-digit phone number"
              />
              {errors.phoneNumber && (
                <p className="mt-2 text-sm text-red-600">{errors.phoneNumber}</p>
              )}
            </div>
          </div>
        </div>

        {/* Username and Date of Birth - 2 columns */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div>
            <label htmlFor="username" className="block text-sm/6 font-medium text-gray-900">
              Username
            </label>
            <div className="mt-2">
              <input
                id="username"
                name="username"
                type="text"
                required
                value={formData.username}
                onChange={handleChange}
                className={`block w-full rounded-md bg-white px-4 py-3 text-base text-gray-900 border border-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6 ${
                  errors.username ? 'border-red-300' : ''
                }`}
                placeholder="Username (8-15 chars)"
              />
              {errors.username && (
                <p className="mt-2 text-sm text-red-600">{errors.username}</p>
              )}
            </div>
          </div>

          <div>
            <label htmlFor="dateOfBirth" className="block text-sm/6 font-medium text-gray-900">
              Date of Birth
            </label>
            <div className="mt-2">
              <input
                id="dateOfBirth"
                name="dateOfBirth"
                type="date"
                required
                value={formData.dateOfBirth}
                onChange={handleChange}
                className={`block w-full rounded-md bg-white px-4 py-3 text-base text-gray-900 border border-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6 ${
                  errors.dateOfBirth ? 'border-red-300' : ''
                }`}
              />
              {errors.dateOfBirth && (
                <p className="mt-2 text-sm text-red-600">{errors.dateOfBirth}</p>
              )}
            </div>
          </div>
        </div>

        {/* Password and Confirm Password - 2 columns */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div>
            <label htmlFor="password" className="block text-sm/6 font-medium text-gray-900">
              Password
            </label>
            <div className="mt-2">
              <input
                id="password"
                name="password"
                type="password"
                required
                value={formData.password}
                onChange={handleChange}
                className={`block w-full rounded-md bg-white px-4 py-3 text-base text-gray-900 border border-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6 ${
                  errors.password ? 'border-red-300' : ''
                }`}
                placeholder="Create strong password"
              />
              {errors.password && (
                <p className="mt-2 text-sm text-red-600">{errors.password}</p>
              )}
            </div>
          </div>

          <div>
            <label htmlFor="confirmPassword" className="block text-sm/6 font-medium text-gray-900">
              Confirm Password
            </label>
            <div className="mt-2">
              <input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                required
                value={formData.confirmPassword}
                onChange={handleChange}
                className={`block w-full rounded-md bg-white px-4 py-3 text-base text-gray-900 border border-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6 ${
                  errors.confirmPassword ? 'border-red-300' : ''
                }`}
                placeholder="Confirm password"
              />
              {errors.confirmPassword && (
                <p className="mt-2 text-sm text-red-600">{errors.confirmPassword}</p>
              )}
            </div>
          </div>
        </div>

        {/* Purpose - Full width */}
        <div>
          <label htmlFor="purpose" className="block text-sm/6 font-medium text-gray-900">
            Purpose of Using
          </label>
          <div className="mt-2">
            <select
              id="purpose"
              name="purpose"
              value={formData.purpose}
              onChange={handleChange}
              className="block w-full rounded-md bg-white px-4 py-3 text-base text-gray-900 border border-gray-300 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
              required
            >
              <option value="PERSONAL">Personal Use</option>
              <option value="WORK">Work</option>
              <option value="COMPANY">Company</option>
            </select>
          </div>
        </div>
      </div>

      <Button
        type="button"
        onClick={handleNext}
        className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-medium py-3 px-4 rounded-xl transition-all duration-200 transform hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 shadow-lg"
      >
        {formData.purpose === 'PERSONAL' ? 'Create Account' : 'Continue to Step 2'}
      </Button>
    </div>
  );

  const renderStep2 = () => (
    <div className="space-y-6">
      {(formData.purpose === 'WORK' || formData.purpose === 'COMPANY') && (
        <div className="space-y-6">
          <h3 className="text-lg font-medium text-gray-900">Work Information</h3>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div>
              <label htmlFor="department" className="block text-sm/6 font-medium text-gray-900">
                Department
              </label>
              <div className="mt-2">
                <input
                  id="department"
                  name="department"
                  type="text"
                  value={formData.department}
                  onChange={handleChange}
                  className={`block w-full rounded-md bg-white px-4 py-3 text-base text-gray-900 border border-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6 ${
                    errors.department ? 'border-red-300' : ''
                  }`}
                  placeholder="Enter your department"
                />
                {errors.department && (
                  <p className="mt-2 text-sm text-red-600">{errors.department}</p>
                )}
              </div>
            </div>

            <div>
              <label htmlFor="workEmail" className="block text-sm/6 font-medium text-gray-900">
                Work Email
              </label>
              <div className="mt-2">
                <input
                  id="workEmail"
                  name="workEmail"
                  type="email"
                  value={formData.workEmail}
                  onChange={handleChange}
                  className={`block w-full rounded-md bg-white px-4 py-3 text-base text-gray-900 border border-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6 ${
                    errors.workEmail ? 'border-red-300' : ''
                  }`}
                  placeholder="Enter your work email"
                />
                {errors.workEmail && (
                  <p className="mt-2 text-sm text-red-600">{errors.workEmail}</p>
                )}
              </div>
            </div>
          </div>

          <div>
            <label htmlFor="workLocation" className="block text-sm/6 font-medium text-gray-900">
              Work Location
            </label>
            <div className="mt-2">
              <input
                id="workLocation"
                name="workLocation"
                type="text"
                value={formData.workLocation}
                onChange={handleChange}
                className={`block w-full rounded-md bg-white px-4 py-3 text-base text-gray-900 border border-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6 ${
                  errors.workLocation ? 'border-red-300' : ''
                }`}
                placeholder="Enter your work location"
              />
              {errors.workLocation && (
                <p className="mt-2 text-sm text-red-600">{errors.workLocation}</p>
              )}
            </div>
          </div>
        </div>
      )}

      {formData.purpose === 'COMPANY' && (
        <div className="space-y-6">
          <h3 className="text-lg font-medium text-gray-900">Company Information</h3>
          
          <div>
            <label htmlFor="companyName" className="block text-sm/6 font-medium text-gray-900">
              Company Name
            </label>
            <div className="mt-2">
              <input
                id="companyName"
                name="companyName"
                type="text"
                value={formData.companyName}
                onChange={handleChange}
                className={`block w-full rounded-md bg-white px-4 py-3 text-base text-gray-900 border border-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6 ${
                  errors.companyName ? 'border-red-300' : ''
                }`}
                placeholder="Enter company name"
              />
              {errors.companyName && (
                <p className="mt-2 text-sm text-red-600">{errors.companyName}</p>
              )}
            </div>
          </div>

          <div>
            <label htmlFor="companyWebsite" className="block text-sm/6 font-medium text-gray-900">
              Company Website
            </label>
            <div className="mt-2">
              <input
                id="companyWebsite"
                name="companyWebsite"
                type="url"
                value={formData.companyWebsite}
                onChange={handleChange}
                className="block w-full rounded-md bg-white px-4 py-3 text-base text-gray-900 border border-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                placeholder="https://www.company.com"
              />
            </div>
          </div>

          <div>
            <label htmlFor="industry" className="block text-sm/6 font-medium text-gray-900">
              Industry
            </label>
            <div className="mt-2">
              <input
                id="industry"
                name="industry"
                type="text"
                value={formData.industry}
                onChange={handleChange}
                className={`block w-full rounded-md bg-white px-4 py-3 text-base text-gray-900 border border-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6 ${
                  errors.industry ? 'border-red-300' : ''
                }`}
                placeholder="Enter industry"
              />
              {errors.industry && (
                <p className="mt-2 text-sm text-red-600">{errors.industry}</p>
              )}
            </div>
          </div>

          <div>
            <label htmlFor="numberOfEmployees" className="block text-sm/6 font-medium text-gray-900">
              Number of Employees
            </label>
            <div className="mt-2">
              <input
                id="numberOfEmployees"
                name="numberOfEmployees"
                type="number"
                value={formData.numberOfEmployees}
                onChange={handleChange}
                className={`block w-full rounded-md bg-white px-4 py-3 text-base text-gray-900 border border-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6 ${
                  errors.numberOfEmployees ? 'border-red-300' : ''
                }`}
                placeholder="Enter number of employees"
              />
              {errors.numberOfEmployees && (
                <p className="mt-2 text-sm text-red-600">{errors.numberOfEmployees}</p>
              )}
            </div>
          </div>

          <div>
            <label htmlFor="companyAddress" className="block text-sm/6 font-medium text-gray-900">
              Company Address
            </label>
            <div className="mt-2">
              <textarea
                id="companyAddress"
                name="companyAddress"
                value={formData.companyAddress}
                onChange={handleChange}
                placeholder="Enter company address"
                rows={3}
                className={`block w-full rounded-md bg-white px-4 py-3 text-base text-gray-900 border border-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6 ${
                  errors.companyAddress ? 'border-red-300' : ''
                }`}
              />
              {errors.companyAddress && (
                <p className="mt-2 text-sm text-red-600">{errors.companyAddress}</p>
              )}
            </div>
          </div>

          <div>
            <label htmlFor="roleInCompany" className="block text-sm/6 font-medium text-gray-900">
              Your Role in Company
            </label>
            <div className="mt-2">
              <input
                id="roleInCompany"
                name="roleInCompany"
                type="text"
                value={formData.roleInCompany}
                onChange={handleChange}
                className={`block w-full rounded-md bg-white px-4 py-3 text-base text-gray-900 border border-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6 ${
                  errors.roleInCompany ? 'border-red-300' : ''
                }`}
                placeholder="Enter your role in company"
              />
              {errors.roleInCompany && (
                <p className="mt-2 text-sm text-red-600">{errors.roleInCompany}</p>
              )}
            </div>
          </div>
        </div>
      )}

      <div className="flex space-x-4">
        <Button
          type="button"
          onClick={handleBack}
          className="flex-1 bg-gray-500 hover:bg-gray-600 text-white font-medium py-3 px-4 rounded-lg transition-colors"
        >
          Back
        </Button>
        
        <Button
          type="submit"
          disabled={isLoading}
          className="flex-1 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-medium py-3 px-4 rounded-xl transition-all duration-200 transform hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none shadow-lg"
        >
          {isLoading ? (
            <div className="flex items-center justify-center">
              <Loader size="sm" className="mr-2" />
              Creating Account...
            </div>
          ) : (
            <div className="flex items-center justify-center">
              Create Account
              <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          )}
        </Button>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <form onSubmit={handleSubmit}>
        {currentStep === 1 ? renderStep1() : renderStep2()}
        
        {/* Submit Error */}
        {errors.submit && (
          <div className="mt-4 bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-md text-sm">
            {errors.submit}
          </div>
        )}
      </form>

    </div>
  );
};

export default RegisterForm;