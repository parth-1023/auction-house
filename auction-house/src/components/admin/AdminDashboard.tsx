'use client';
import React, { useState } from 'react';
import FreezeItems from './FreezeItems';
import UnfreezeItems from './UnfreezeItems';
import PersonIcon from '@mui/icons-material/Person';
import Snackbar from '@mui/material/Snackbar';
import MuiAlert from '@mui/material/Alert';

const AdminDashboard = () => {
  const [currentTab, setCurrentTab] = useState("Freeze Items");
  const [successMessage, setSuccessMessage] = useState('');
  const [error, setError] = useState('');

  const renderTabContent = () => {
    switch (currentTab) {
      case "Freeze Items":
        return <FreezeItems />;
      case "Unfreeze Items":
        return <UnfreezeItems />;
      default:
        return null;
    }
  };

  const handleCloseSnackbar = () => {
    setError('');
    setSuccessMessage('');
  };

  return (
    <div className="p-8 bg-gray-100 min-h-screen">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold">Admin Dashboard</h1>
        <div className="flex items-center space-x-4">
          <button
            onClick={() => (window.location.href = '/pages/admin')}
            className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
          >
            Generate Auction Report
          </button>
          <button
            onClick={() => (window.location.href = '/pages/generateforensicReport')}
            className="bg-purple-500 text-white px-4 py-2 rounded hover:bg-purple-600"
          >
            Generate Forensic Report
          </button>
          <div className="flex items-center justify-center bg-blue-500 text-white rounded-full overflow-hidden w-10 h-10 hover:bg-blue-600 cursor-pointer">
            <PersonIcon className="text-2xl" />
          </div>
        </div>
      </div>

      <div className="flex justify-center space-x-4 mb-8">
        <div className="border-b border-gray-200">
          {['Freeze Items', 'Unfreeze Items'].map((tab) => (
            <button
              key={tab}
              className={`px-4 py-2 ${
                currentTab === tab
                  ? 'border-b-2 border-blue-500 text-blue-500'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
              onClick={() => setCurrentTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {renderTabContent()}

      <Snackbar 
        open={!!successMessage} 
        autoHideDuration={6000} 
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      >
        <MuiAlert onClose={handleCloseSnackbar} severity="success" sx={{ width: '100%' }}>
          {successMessage}
        </MuiAlert>
      </Snackbar>

      <Snackbar 
        open={!!error} 
        autoHideDuration={6000} 
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      >
        <MuiAlert onClose={handleCloseSnackbar} severity="error" sx={{ width: '100%' }}>
          {error}
        </MuiAlert>
      </Snackbar>
    </div>
  );
};

export default AdminDashboard;