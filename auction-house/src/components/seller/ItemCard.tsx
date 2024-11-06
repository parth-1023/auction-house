// ItemCard.tsx
import React from 'react';

interface ItemCardProps {
    item: any;
    children: React.ReactNode;
}

const ItemCard: React.FC<ItemCardProps> = ({ item, children }) => (
    <div className="flex items-center mb-4 p-4 bg-white shadow rounded">
        <div className="mr-4">
            <img src={item.image_url} alt={item.name} className="w-16 h-16 object-cover" />
        </div>
        <div className="flex-1">
            <h3 className="text-xl font-semibold">{item.name}</h3>
            <p className="text-sm font-extralight">{item.description}</p>
            {children}
        </div>
    </div>
);

export default ItemCard;
