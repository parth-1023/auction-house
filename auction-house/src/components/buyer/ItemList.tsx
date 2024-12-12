import React from 'react';
import ItemCard from './ItemCard';

interface Item {
    item_id: number; // Adjusted to match the field name
    name: string;
    image_url: string;
    max_price: number;
    published_date: string;
    description: string;
    expiration_date: string;
    is_buy_now: number;
}


interface ItemListProps {
    items: Item[];
    isLoading: boolean;
    timeLeft: Record<string, string>;
    onItemClick: (itemId: string) => void;
}

const ItemList: React.FC<ItemListProps> = ({ items, isLoading, timeLeft, onItemClick }) => {
    if (isLoading) {
        return <div className="flex items-center justify-center h-[50vh]">Loading...</div>;
    }

    if (items.length === 0) {
        return <p className="text-center text-gray-500">No items available matching the search.</p>;
    }

    return (
        <div className="grid grid-cols-[repeat(auto-fill,minmax(250px,1fr))] gap-6 p-6">
            {items.map((item: Item, index: number) => (
                <ItemCard
                    key={item.item_id || `fallback-${index}`}  // Ensure unique key
                    item={item}
                    onClick={() => onItemClick(`${item.item_id}`)}
                    timeLeft={timeLeft[item.item_id]}
                />
            ))}
        </div>
    );
};

export default ItemList;