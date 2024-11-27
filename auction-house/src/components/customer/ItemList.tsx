import React from 'react';
import ItemCard from './ItemCard';
import Loading from './Loading';
import NoItems from './NoItems';


const ItemList = ({ items, isLoading, timeLeft, onItemClick }: any) => {
    if (isLoading) {
        return <div className="flex items-center justify-center h-[50vh]">Loading...</div>;
    }

    if (items.length === 0) {
        return <p className="text-center text-gray-500">No items available matching the search.</p>;
    }

    return (
        <div className="grid grid-cols-[repeat(auto-fill,minmax(250px,1fr))] gap-6 p-6">
            {items.map((item, index) => (
                <ItemCard
                    key={item.item_id || `fallback-${index}`}  // Ensure unique key
                    item={item}
                    onClick={() => onItemClick(item.item_id)}
                    timeLeft={timeLeft[item.item_id]}
                />
            ))}
        </div>
    );
};

export default ItemList;