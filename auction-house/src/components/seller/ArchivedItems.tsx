// ArchivedItems.tsx
import React from 'react';
import ItemCard from './ItemCard';

interface ArchivedItemsProps {
    items: any[];
}

const ArchivedItems: React.FC<ArchivedItemsProps> = ({ items }) => {
    return (
        <div>
            {items.length > 0 ? (
                items.map((item) => (
                    <ItemCard key={item.id} item={item}>
                        {/* Add any specific actions or info related to Archived items here */}
                        <p className="text-gray-500">This item has been archived.</p>
                    </ItemCard>
                ))
            ) : (
                <p className="text-gray-500">No archived items found.</p>
            )}
        </div>
    );
};

export default ArchivedItems;
