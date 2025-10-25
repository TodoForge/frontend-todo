import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { Provider } from 'react-redux'
import store from './store/index.js'
import { NetworkProvider } from './providers/NetworkProvider.jsx'
import ErrorBoundary from './components/ErrorBoundary/ErrorBoundary.jsx'
import { AuthProvider } from './providers/AuthProvider.jsx'
import { ThemeProvider } from './providers/ThemeProvider.jsx'
import { ToastProvider } from './providers/ToastProvider.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Provider store={store}>
      <NetworkProvider>
        <ErrorBoundary>
          <AuthProvider>
             <ThemeProvider>
              <ToastProvider>
                <App />
              </ToastProvider>
            </ThemeProvider>
          </AuthProvider>
        </ErrorBoundary>
      </NetworkProvider>
    </Provider>
  </React.StrictMode>,
)
