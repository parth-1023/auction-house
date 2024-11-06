// InactiveItems.tsx
import React from 'react';
import ItemCard from './ItemCard';

interface InactiveItemsProps {
    items: any[];
}

const InactiveItems: React.FC<InactiveItemsProps> = ({ items }) => {
    return (
        <div>
            {items.length > 0 ? (
                items.map((item) => (
                    <ItemCard key={item.id} item={item}>
                        {/* Add any specific actions or info related to Inactive items here */}
                        <p className="text-gray-500">Starting Price: ${item.startingPrice || 'N/A'}</p>
                    </ItemCard>
                ))
            ) : (
                <p className="text-gray-500">No inactive items found.</p>
            )}
        </div>
    );
};

export default InactiveItems;
