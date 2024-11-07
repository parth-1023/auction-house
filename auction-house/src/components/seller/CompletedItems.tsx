import React, { useEffect, useState } from 'react';
import ItemsList from './ItemsList';
import apiService from '../../services/apiService';

const CompleteItems = () => {
  const [completeItems, setCompleteItems] = useState([]);

  useEffect(() => {
    apiService.get('/seller/reviewItems').then((response) => {
      console.log("Complete Items Data:", response.items.completed_items); // Log to confirm structure

      // Map `completed_items` to include `id` (or `item_id`)
      const items = response.items.completed_items.map(item => ({
        id: item.id,                // Use `item_id` as `id`
        name: item.name,            // Assuming `name` is a direct property
        image_url: item.image_url,  // Assuming `image_url` is a direct property
        description: item.description // Assuming `description` is a direct property
      }));
      setCompleteItems(items);
    }).catch(error => {
      console.error("Error fetching completed items:", error);
    });
  }, []);

  // Define actions specific to complete items
  const actions = [
    { type: 'fulfill', text: 'Fulfill' },
  ];

  // Action handler for fulfilling an order
  const handleAction = async (itemId, actionType) => {
    if (actionType === 'fulfill') {
      try {
        console.log("Fulfilling order for item with id:", itemId);
        
        await apiService.post('/seller/fulfillOrder', { item_id: itemId });
        alert("Order fulfilled successfully");
      } catch (error) {
        console.error("Error fulfilling order:", error);
        alert("Failed to fulfill order");
      }
    }
  };

  return <ItemsList title="Complete Items" items={completeItems} actions={actions} onAction={handleAction} />;
};

export default CompleteItems;
