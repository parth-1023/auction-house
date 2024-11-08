"use client";
import React, { useState } from "react";
import ActiveItems from "./ActiveItems";
import InactiveItems from "./InactiveItems";
import FailedItems from "./FailedItems";
import ItemTabs from "./ItemTabs";
import FrozenItems from "./FrozenItem";
import ArchiveItems from "./ArchiveItems";
import CompletedItems from "./CompletedItems";
import PersonIcon from "@mui/icons-material/Person";
import apiService from "../../services/apiService";
import axios from 'axios';

const SellerDashboard = () => {
  const [currentTab, setCurrentTab] = useState("Active Items");

  const renderTabContent = () => {
    switch (currentTab) {
      case "Active Items":
        return <ActiveItems />;
      case "Inactive Items":
        return <InactiveItems />;
      case "Frozen Items":
        return <FrozenItems />;
      case "Archive":
        return <ArchiveItems />;
      case "Complete":
        return <CompletedItems />;
      case "Failed":
        return <FailedItems />;
      default:
        return null;
    }
  };

  return (
    <div className="p-8 bg-gray-100 min-h-screen">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold">Hello, Seller</h1>
        <div className="pr-5 flex items-center space-x-4">
          <button
            className="bg-transparent hover:bg-blue-500 text-blue-700 font-semibold hover:text-white py-2 px-4 border border-blue-500 hover:border-transparent rounded"
            onClick={() => (window.location.href = "/pages/addItem")}
          >
            Add Item
          </button>
          <button
            className="bg-transparent hover:bg-red-500 text-red-700 font-semibold hover:text-white py-2 px-4 border border-red-500 hover:border-transparent rounded"
            onClick={async () => {
              try {
                
                const response = await apiService.post(
                  "/seller/closeAccount",
                  {}
                );
                if (response && response.success) {
                  alert("Account closed successfully");
                  window.location.href = "/pages/signUp";
                } 
              } catch (error) {
                if (axios.isAxiosError(error) && error.response) {
                  alert(`${error.response.data.msg}`);
              } else {
                  console.error('Error signing In:', error);
              }
              }
            }}
          >
            Close Account
          </button>

          <div className="flex items-center justify-center bg-blue-500 text-white rounded-full overflow-hidden w-10 h-10 hover:bg-blue-600 cursor-pointer">
            <PersonIcon className="text-2xl" />
          </div>
        </div>
      </div>

      <div className="flex justify-center items-center mb-8">
        <input
          type="text"
          placeholder="Search"
          className="w-1/2 px-6 py-3 border focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div className="flex justify-center space-x-4 pb-2 mb-8 ">
        <ItemTabs
          categories={[
            "Active Items",
            "Inactive Items",
            "Frozen Items",
            "Archive",
            "Complete",
            "Failed",
          ]}
          onSelectCategory={setCurrentTab}
        />
      </div>
      {renderTabContent()}
    </div>
  );
};

export default SellerDashboard;