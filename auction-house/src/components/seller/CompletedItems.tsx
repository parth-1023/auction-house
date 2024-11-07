import React, { useEffect, useState } from 'react';
import ItemsList from './ItemsList';
import apiService from '../../services/apiService';

const CompleteItems = () => {
  const [completeItems, setCompleteItems] = useState([]);

  useEffect(() => {
    apiService.get('/seller/reviewItems').then((response) => {
      console.log("Complete Items Data:", response.items.completed_items); 
      
      const items = response.items.completed_items.map(item => ({
        id: item.id,               
        name: item.name,            
        image_url: item.image_url,  
        description: item.description 
      }));
      setCompleteItems(items);
    }).catch(error => {
      console.error("Error fetching completed items:", error);
    });
  }, []);

  
  const actions = [
    { type: 'fulfill', text: 'Fulfill' },
  ];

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
