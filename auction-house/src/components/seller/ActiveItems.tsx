// ActiveItems.tsx
import React from 'react';
import ItemCard from './ItemCard';

interface ActiveItemsProps {
    items: any[];
}

const ActiveItems: React.FC<ActiveItemsProps> = ({ items }) => {
    return (
        <div>
            {items.length > 0 ? (
                items.map((item) => (
                    <ItemCard key={item.id} item={item}>
                        {/* Add any specific actions or info related to Active items here */}
                        <p className="text-gray-500">Current Bid: ${item.currentBid || 'N/A'}</p>
                    </ItemCard>
                ))
            ) : (
                <p className="text-gray-500">No active items found.</p>
            )}
        </div>
    );
};

export default ActiveItems;
