// ItemTabs.tsx
import React from 'react';

interface ItemTabsProps {
    selectedTab: string;
    onSelectTab: (tab: string) => void;
}

const ItemTabs: React.FC<ItemTabsProps> = ({ selectedTab, onSelectTab }) => {
    const tabs = ['active', 'inactive', 'frozen', 'archived', 'complete', 'fail'];

    return (
        <div className="flex justify-center space-x-4 mb-6">
            {tabs.map((tab) => (
                <button
                    key={tab}
                    onClick={() => onSelectTab(tab)}
                    className={`px-4 py-2 rounded ${
                        selectedTab === tab ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-700'
                    }`}
                >
                    {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
            ))}
        </div>
    );
};

export default ItemTabs;
