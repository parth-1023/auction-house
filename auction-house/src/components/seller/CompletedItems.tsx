// CompletedItems.tsx
import React from 'react';
import ItemCard from './ItemCard';

interface CompletedItemsProps {
    items: any[];
}

const CompletedItems: React.FC<CompletedItemsProps> = ({ items }) => {
    return (
        <div>
            {items.length > 0 ? (
                items.map((item) => (
                    <ItemCard key={item.id} item={item}>
                        {/* Add any specific actions or info related to Completed items here */}
                        <p className="text-green-500">Sold for: ${item.soldPrice || 'N/A'}</p>
                        <p className="text-gray-500">Buyer: {item.buyerName || 'N/A'}</p>
                    </ItemCard>
                ))
            ) : (
                <p className="text-gray-500">No completed items found.</p>
            )}
        </div>
    );
};

export default CompletedItems;
