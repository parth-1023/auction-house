import React from 'react';
import ItemCard from './ItemCard';

const ItemsList = ({ title, items, actions, onAction }) => (
  <div className="p-4 bg-white rounded-lg shadow-lg">
    <h2 className="text-xl font-semibold mb-4">{title}</h2>
    <div className="space-y-4">
      {items.length ? (
        items.map((item) => (
          <ItemCard key={item.id} item={item} actions={actions} onAction={onAction} />
        ))
      ) : (
        <p className="text-gray-500">No items in this category.</p>
      )}
    </div>
  </div>
);

export default ItemsList;
