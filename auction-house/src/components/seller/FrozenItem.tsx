// FrozenItems.tsx
import React from 'react';
import ItemCard from './ItemCard';

interface FrozenItemsProps {
    items: any[];
}

const FrozenItems: React.FC<FrozenItemsProps> = ({ items }) => {
    return (
        <div>
            {items.length > 0 ? (
                items.map((item) => (
                    <ItemCard key={item.id} item={item}>
                        {/* Add any specific actions or info related to Frozen items here */}
                        <p className="text-red-500">Item is currently frozen.</p>
                    </ItemCard>
                ))
            ) : (
                <p className="text-gray-500">No frozen items found.</p>
            )}
        </div>
    );
};

export default FrozenItems;
