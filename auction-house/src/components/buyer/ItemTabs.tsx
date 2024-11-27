import React, { useState } from 'react';

const ItemTabs = ({ categories, onSelectCategory }) => {
    const [activeTab, setActiveTab] = useState(categories[0]);

    const handleTabClick = (category) => {
        setActiveTab(category);
        onSelectCategory(category);
    };

    return (
        <div className="flex space-x-4 border-b pb-2 mb-8">
            {categories.map((category) => (
                <button
                    key={category}
                    onClick={() => handleTabClick(category)}
                    className={` px-16 ${activeTab === category
                            ? 'text-blue-500 border-b-2 border-blue-500'
                            : 'text-gray-500'
                        }`}
                >
                    {category}
                </button>
            ))}
        </div>
    );
};

export default ItemTabs;
