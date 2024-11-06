'use client';
import React, { useState, useEffect } from 'react';
import ItemTabs from './ItemTabs';
import ActiveItems from './ActiveItems';
import InactiveItems from './InactiveItems';
import ArchivedItems from './ArchivedItems';
import CompletedItems from './CompletedItems';
import FailedItems from './FailedItems';
import { fetchAllItems } from '../../services/apiService';
import FrozenItems from './FrozenItem';

const SellerDashboard: React.FC = () => {
    const [items, setItems] = useState<any>({
        active: [],
        inactive: [],
        frozen: [],
        archived: [],
        complete: [],
        fail: [],
    });
    const [selectedTab, setSelectedTab] = useState<string>('active');

    // Function to fetch and categorize items
    const loadItems = async () => {
        try {
            console.log('Start fetching');
            const response = await fetchAllItems();
            console.log('Full response:', response);

            if (response.success && response.items) {
                const categorizedItems = {
                    active: response.items.active_items || [],
                    inactive: response.items.inactive_items || [],
                    frozen: response.items.frozen_items || [],
                    archived: response.items.archived_items || [],
                    complete: response.items.completed_items || [],
                    fail: response.items.failed_items || [],
                };
                setItems(categorizedItems);
            } else {
                // Reset if no data found
                setItems({
                    active: [],
                    inactive: [],
                    frozen: [],
                    archived: [],
                    complete: [],
                    fail: [],
                });
            }
        } catch (error) {
            console.error('Error loading items:', error);
        }
    };

    useEffect(() => {
        loadItems();
    }, []);

    // Render content based on selected tab
    const renderTabContent = () => {
        switch (selectedTab) {
            case 'active':
                return <ActiveItems items={items.active} />;
            case 'inactive':
                return <InactiveItems items={items.inactive} />;
            case 'frozen':
                return <FrozenItems items={items.frozen} />;
            case 'archived':
                return <ArchivedItems items={items.archived} />;
            case 'complete':
                return <CompletedItems items={items.complete} />;
            case 'fail':
                return <FailedItems items={items.fail} />;
            default:
                return <p className="text-gray-500">No items found for this category.</p>;
        }
    };

    return (
        <div className="p-8 bg-gray-100 min-h-screen">
            <h1 className="text-3xl font-bold mb-6">Hello, Seller</h1>
            <div className="flex justify-center mb-6">
                <input
                    type="text"
                    placeholder="Search"
                    className="p-2 border rounded-md w-1/3 shadow-sm"
                />
            </div>
            <ItemTabs selectedTab={selectedTab} onSelectTab={setSelectedTab} />
            <div className="item-list mt-4">
                {renderTabContent()}
            </div>
        </div>
    );
};

export default SellerDashboard;
