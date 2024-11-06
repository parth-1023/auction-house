// FailedItems.tsx
import React from 'react';
import ItemCard from './ItemCard';

interface FailedItemsProps {
    items: any[];
}

const FailedItems: React.FC<FailedItemsProps> = ({ items }) => {
    return (
        <div>
            {items.length > 0 ? (
                items.map((item) => (
                    <ItemCard key={item.id} item={item}>
                        {/* Add any specific actions or info related to Failed items here */}
                        <p className="text-red-500">Listing failed. No bids received.</p>
                    </ItemCard>
                ))
            ) : (
                <p className="text-gray-500">No failed items found.</p>
            )}
        </div>
    );
};

export default FailedItems;
