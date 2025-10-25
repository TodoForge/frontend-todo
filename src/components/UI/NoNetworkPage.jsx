import React from 'react';

const NoNetworkPage = () => {
  return (
    <div className="flex items-center justify-center h-screen text-center">
      <h1 className="text-4xl font-bold mb-4">No Internet Connection</h1>
      <p className="text-lg text-gray-600">
        Please check your network and try again.
      </p>
    </div>
  );
};

export default NoNetworkPage;
