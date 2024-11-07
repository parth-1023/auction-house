import React, { useEffect, useState } from 'react';
import ItemsList from './ItemsList';
import apiService from '../../services/apiService';

const FrozenItems = () => {
  const [frozenItems, setFrozenItems] = useState([]);

  useEffect(() => {
    apiService.get('/seller/reviewItems').then((response) => {
      console.log("Frozen Items Data:", response.items.frozen_items); // Log to confirm structure

      // Map `frozen_items` to include `id` (or `item_id`)
      const items = response.items.frozen_items.map(item => ({
        id: item.id,                 // Use item_id as `id`
        name: item.name,             // Assuming the backend sends `name` directly
        image_url: item.image_url,   // Assuming `image_url` is a direct property
        description: item.description // Assuming `description` is a direct property
      }));
      setFrozenItems(items);
    }).catch(error => {
      console.error("Error fetching frozen items:", error);
    });
  }, []);

  // Define actions specific to frozen items
  const actions = [
    { type: 'unfreeze', text: 'Request Unfreeze' },
  ];

  // Action handler for requesting unfreeze
  const handleAction = async (itemId, actionType) => {
    if (actionType === 'unfreeze') {
      try {
        console.log("Requesting unfreeze for item with id:", itemId);
        
        await apiService.post('/seller/requestUnfreeze', { item_id: itemId });
        alert("Unfreeze request sent successfully");
      } catch (error) {
        console.error("Error requesting unfreeze:", error);
        alert("Failed to request unfreeze");
      }
    }
  };

  return <ItemsList title="Frozen Items" items={frozenItems} actions={actions} onAction={handleAction} />;
};

export default FrozenItems;

