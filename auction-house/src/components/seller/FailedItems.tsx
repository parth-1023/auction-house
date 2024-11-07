import React, { useEffect, useState } from 'react';
import ItemsList from './ItemsList';
import apiService from '../../services/apiService';

const FailedItems = () => {
  const [failedItems, setFailedItems] = useState([]);

  useEffect(() => {
    apiService.get('/seller/reviewItems').then((response) => {
      console.log("Failed Items Data:", response.items.failed_items); // Log to confirm structure

      // Map `failed_items` to include `id` (or `item_id`)
      const items = response.items.failed_items.map(item => ({
        id: item.id,                // Use `item_id` as `id`
        name: item.name,            // Assuming `name` is a direct property
        image_url: item.image_url,  // Assuming `image_url` is a direct property
        description: item.description // Assuming `description` is a direct property
      }));
      setFailedItems(items);
    }).catch(error => {
      console.error("Error fetching failed items:", error);
    });
  }, []);

  // Define actions for failed items
  const actions = [
    { type: 'edit', text: 'Edit' },
    { type: 'remove', text: 'Remove' },
    { type: 'publish', text: 'Publish' },
    { type: 'archive', text: 'Archive' },
  ];

  // Action handler for failed items
  const handleAction = async (itemId, actionType) => {
    let endpoint = "";
    let successMessage = "";

    switch(actionType) {
      case "publish":
        endpoint = "/seller/publishItem";
        successMessage = "Item published successfully";
        break;
      case "archive":
        endpoint = "/seller/archiveItem";
        successMessage = "Item archived successfully";
        break;
      case "remove":
        alert("Edit functionality not yet implemented");
        break;
      case "edit":
        alert("Edit functionality not yet implemented");
        return;
      default:
        return;
    }

    try {
      console.log(`Performing ${actionType} action for item with id:`, itemId);

      await apiService.post(endpoint, { item_id: itemId });
      alert(successMessage);
      setFailedItems(failedItems.filter(item => item.id !== itemId));
    } catch (error) {
      console.error(`Error performing ${actionType} action on item:`, error);
      alert(`Failed to ${actionType} item`);
    }
  };

  return <ItemsList title="Failed Items" items={failedItems} actions={actions} onAction={handleAction} />;
};

export default FailedItems;
