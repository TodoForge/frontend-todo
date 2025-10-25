import React, { createContext, useState, useEffect } from 'react';
import NoNetworkPage from '../components/UI/NoNetworkPage';

export const NetworkContext = createContext();

export const NetworkProvider = ({ children }) => {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [isSlow, setIsSlow] = useState(false);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    // Optional: check slow network via navigator.connection
    if (navigator.connection) {
      const updateConnectionStatus = () => {
        const slowTypes = ['slow-2g', '2g', '3g'];
        setIsSlow(slowTypes.includes(navigator.connection.effectiveType));
      };
      navigator.connection.addEventListener('change', updateConnectionStatus);
      updateConnectionStatus(); // Initial check
      return () => navigator.connection.removeEventListener('change', updateConnectionStatus);
    }

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  if (!isOnline) {
    return <NoNetworkPage />;
  }

  return (
    <NetworkContext.Provider value={{ isOnline, isSlow }}>
      {children}
    </NetworkContext.Provider>
  );
};
