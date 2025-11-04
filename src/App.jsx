import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './store';
import { LoginPage, RegisterPage } from './features/auth';
import RegistrationSuccessPage from './features/auth/pages/RegistrationSuccessPage';
import EmailVerificationForm from './features/auth/components/EmailVerificationForm';
import PurposeSelectionPage from './features/auth/components/PurposeSelectionPage';
import IntegrationSetupPage from './features/auth/components/IntegrationSetupPage';
import PersonalIntegrationSetup from './features/auth/components/PersonalIntegrationSetup';
import WorkIntegrationSetup from './features/auth/components/WorkIntegrationSetup';
import CompanyIntegrationSetup from './features/auth/components/CompanyIntegrationSetup';
import TodoistOnboardingFlow from './features/auth/components/TodoistOnboardingFlow';
import DashboardPage from './features/dashboard/pages/DashboardPage';
import './App.css';

function App() {
  return (
    <Provider store={store}>
      <Router>
        <div className="min-h-screen bg-gray-100">
          <Routes>
            {/* Auth Routes */}
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/registration-success" element={<RegistrationSuccessPage />} />
            <Route path="/verify-email" element={<EmailVerificationForm />} />
            <Route path="/purpose-selection" element={<TodoistOnboardingFlow />} />
            <Route path="/integration-setup" element={<IntegrationSetupPage />} />
            <Route path="/personal-integration-setup" element={<PersonalIntegrationSetup />} />
            <Route path="/work-integration-setup" element={<WorkIntegrationSetup />} />
            <Route path="/company-integration-setup" element={<CompanyIntegrationSetup />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            
            {/* Default redirect to login */}
            <Route path="/" element={<LoginPage />} />
          </Routes>
        </div>
      </Router>
    </Provider>
  );
}

export default App;