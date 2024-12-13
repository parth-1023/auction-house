// 'use client';
// import React, { useState } from "react";
// import ActiveItems from "./ActiveItems";
// import InactiveItems from "./InactiveItems";
// import FailedItems from "./FailedItems";
// import ItemTabs from "./ItemTabs";
// import FrozenItems from "./FrozenItem";
// import ArchiveItems from "./ArchiveItems";
// import CompletedItems from "./CompletedItems";
// import PersonIcon from "@mui/icons-material/Person";
// import apiService from "../../services/apiService";
// import { useRouter } from "next/navigation";
// import Snackbar from '@mui/material/Snackbar';
// import MuiAlert from '@mui/material/Alert';

// const SellerDashboard = () => {
//   const [currentTab, setCurrentTab] = useState("Active Items");
//   const router = useRouter();
//   const [successMessage, setSuccessMessage] = useState('');
//   const [error, setError] = useState('');

//   const renderTabContent = () => {
//     switch (currentTab) {
//       case "Active Items":
//         return <ActiveItems />;
//       case "Inactive Items":
//         return <InactiveItems />;
//       case "Frozen Items":
//         return <FrozenItems />;
//       case "Archive":
//         return <ArchiveItems />;
//       case "Complete":
//         return <CompletedItems />;
//       case "Failed":
//         return <FailedItems />;
//       default:
//         return null;
//     }
//   };

//   const handleAddItem = () => {
//     router.push("/pages/addItem");
//   };

//   const handleCloseAccount = async () => {
//     try {
//       const response = await apiService.post("/seller/closeAccount", {});
//       if (response && response.success) {
//         alert("Account closed successfully");
//         router.push("/pages/signUp");
//       }
//     } catch (error) { // Specify the error type
//       if (error.response) {
//         setError(`${error.response.data.msg}`);
//       } else {
//         setError("Error closing account: ${error}");
//       }
//     }
//   };
//   const handleCloseSnackbar = () => {
//     setError('');
//     setSuccessMessage('');
//   };

//   return (
//     <div className="p-8 bg-gray-100 min-h-screen">
//       <div className="flex items-center justify-between mb-8">
//         <h1 className="text-3xl font-bold">Hello, Seller</h1>
//         <div className="pr-5 flex items-center space-x-4">
//           <button
//             className="bg-transparent hover:bg-blue-500 text-blue-700 font-semibold hover:text-white py-2 px-4 border border-blue-500 hover:border-transparent rounded"
//             onClick={handleAddItem}
//           >
//             Add Item
//           </button>
//           <button
//             className="bg-transparent hover:bg-red-500 text-red-700 font-semibold hover:text-white py-2 px-4 border border-red-500 hover:border-transparent rounded"
//             onClick={handleCloseAccount}
//           >
//             Close Account
//           </button>

//           <div className="flex items-center justify-center bg-blue-500 text-white rounded-full overflow-hidden w-10 h-10 hover:bg-blue-600 cursor-pointer">
//             <PersonIcon className="text-2xl" />
//           </div>
//         </div>
//       </div>

//       <div className="flex justify-center items-center mb-8">
//         <input
//           type="text"
//           placeholder="Search"
//           className="w-1/2 px-6 py-3 border focus:outline-none focus:ring-2 focus:ring-blue-500"
//         />
//       </div>

//       <div className="flex justify-center space-x-4 pb-2 mb-8 ">
//         <ItemTabs
//           categories={[
//             "Active Items",
//             "Inactive Items",
//             "Frozen Items",
//             "Archive",
//             "Complete",
//             "Failed",
//           ]}
//           onSelectCategory={setCurrentTab}
//         />
//       </div>
//       {renderTabContent()}
//       {/* Success Snackbar */}
//       <Snackbar open={!!successMessage} autoHideDuration={6000} onClose={handleCloseSnackbar} anchorOrigin={{ vertical: 'top', horizontal: 'center' }}>
//         <MuiAlert onClose={handleCloseSnackbar} severity="success" sx={{ width: '100%' }}>
//           {successMessage}
//         </MuiAlert>
//       </Snackbar>

//       {/* Error Snackbar */}
//       <Snackbar open={!!error} autoHideDuration={6000} onClose={handleCloseSnackbar} anchorOrigin={{ vertical: 'top', horizontal: 'center' }}>
//         <MuiAlert onClose={handleCloseSnackbar} severity="error" sx={{ width: '100%' }}>
//           {error}
//         </MuiAlert>
//       </Snackbar>
//     </div>
//   );
// };

// export default SellerDashboard;
'use client';
import React, { useState } from 'react';
import ActiveItems from './ActiveItems';
import InactiveItems from './InactiveItems';
import FailedItems from './FailedItems';
import ItemTabs from './ItemTabs';
import FrozenItems from './FrozenItem';
import ArchiveItems from './ArchiveItems';
import CompletedItems from './CompletedItems';
import PersonIcon from '@mui/icons-material/Person';
import apiService from '../../services/apiService';
import { useRouter } from 'next/navigation';
import Snackbar from '@mui/material/Snackbar';
import MuiAlert from '@mui/material/Alert';

const SellerDashboard = () => {
  const [currentTab, setCurrentTab] = useState('Active Items');
  const [refreshKey, setRefreshKey] = useState(0);
  const [successMessage, setSuccessMessage] = useState('');
  const [error, setError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const router = useRouter();

  // Centralized Data Refresh
  const refreshItems = () => {
    setRefreshKey((prevKey) => prevKey + 1);
  };

  // Tab Renderer
  const renderTabContent = () => {
    switch (currentTab) {
      case 'Active Items':
        return <ActiveItems refreshKey={refreshKey} searchQuery={searchQuery} />;
      case 'Inactive Items':
        return <InactiveItems refreshKey={refreshKey} searchQuery={searchQuery} />;
      case 'Frozen Items':
        return <FrozenItems refreshKey={refreshKey} searchQuery={searchQuery} />;
      case 'Archive':
        return <ArchiveItems refreshKey={refreshKey} searchQuery={searchQuery} />;
      case 'Complete':
        return <CompletedItems refreshKey={refreshKey} searchQuery={searchQuery} />;
      case 'Failed':
        return <FailedItems refreshKey={refreshKey} searchQuery={searchQuery} />;
      default:
        return null;
    }
  };

  // Add Item Navigation
  const handleAddItem = () => {
    router.push('/pages/addItem');
  };

  // Close Account Action
  const handleCloseAccount = async () => {
    try {
      const response = await apiService.post('/seller/closeAccount', {});
      if (response && response.success) {
        setSuccessMessage('Account closed successfully');
        router.push('/pages/signUp');
      }
    } catch (error) {
      const errorMessage =
        error.response?.data?.msg || `Error closing account: ${error.message}`;
      setError(errorMessage);
    }
  };

  // Search Query Handler
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  // Snackbar Close
  const handleCloseSnackbar = () => {
    setError('');
    setSuccessMessage('');
  };

  return (
    <div className="p-8 bg-gray-100 min-h-screen">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold">Hello, Seller</h1>
        <div className="pr-5 flex items-center space-x-4">
          <button
            className="bg-transparent hover:bg-blue-500 text-blue-700 font-semibold hover:text-white py-2 px-4 border border-blue-500 hover:border-transparent rounded"
            onClick={handleAddItem}
          >
            Add Item
          </button>
          <button
            className="bg-transparent hover:bg-red-500 text-red-700 font-semibold hover:text-white py-2 px-4 border border-red-500 hover:border-transparent rounded"
            onClick={handleCloseAccount}
          >
            Close Account
          </button>
          <div className="flex items-center justify-center bg-blue-500 text-white rounded-full overflow-hidden w-10 h-10 hover:bg-blue-600 cursor-pointer">
            <PersonIcon className="text-2xl" />
          </div>
        </div>
      </div>

      {/* Search Bar */}
      <div className="flex justify-center items-center mb-8">
        <input
          type="text"
          placeholder="Search"
          value={searchQuery}
          onChange={handleSearchChange}
          className="w-1/2 px-6 py-3 border focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Tabs Navigation */}
      <div className="flex justify-center space-x-4 pb-2 mb-8 ">
        <ItemTabs
          categories={[
            'Active Items',
            'Inactive Items',
            'Frozen Items',
            'Archive',
            'Complete',
            'Failed',
          ]}
          onSelectCategory={setCurrentTab}
        />
      </div>

      {/* Render Tab Content */}
      {renderTabContent()}

      {/* Success Snackbar */}
      <Snackbar
        open={!!successMessage}
        autoHideDuration={6000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      >
        <MuiAlert
          onClose={handleCloseSnackbar}
          severity="success"
          sx={{ width: '100%' }}
        >
          {successMessage}
        </MuiAlert>
      </Snackbar>

      {/* Error Snackbar */}
      <Snackbar
        open={!!error}
        autoHideDuration={6000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      >
        <MuiAlert
          onClose={handleCloseSnackbar}
          severity="error"
          sx={{ width: '100%' }}
        >
          {error}
        </MuiAlert>
      </Snackbar>
    </div>
  );
};

export default SellerDashboard;
