import React, { useEffect, useState } from 'react';
import ItemsList from './ItemsList';
import apiService from '../../services/apiService';

const FailedItems = () => {
  const [failedItems, setFailedItems] = useState([]);

  useEffect(() => {
    apiService.get('/seller/reviewItems').then((response) => {
      console.log("Failed Items Data:", response.items.failed_items);

      const items = response.items.failed_items.map(item => ({
        id: item.id,
        name: item.name,
        image_url: item.image_url,
        description: item.description,
        highest_bid: item.highest_bid
      }));
      setFailedItems(items);
    }).catch(error => {
      console.error("Error fetching failed items:", error);
    });
  }, []);

  const actions = [
    { type: 'edit', text: 'Edit' },
    { type: 'remove', text: 'Remove' },
    { type: 'publish', text: 'Publish' },
    { type: 'archive', text: 'Archive' },
  ];

  const handleAction = async (itemId, actionType) => {
    let endpoint = "";
    let successMessage = "";

    switch (actionType) {
      case "publish":
        endpoint = "/seller/publishItem";
        successMessage = "Item published successfully";
        break;
      case "archive":
        endpoint = "/seller/archiveItem";
        successMessage = "Item archived successfully";
        break;
      case "remove":
        endpoint = "/seller/itemRemove";
        successMessage = "Item removed successfully";
        break;
      case "edit":
        alert("Edit functionality not yet implemented");
        return;
      default:
        return;
    }

    try {
      console.log(`Performing ${actionType} action for item with id:`, itemId);

      if (actionType === "remove") {
        await apiService.deleteRequest(endpoint);
      } else {
        await apiService.post(endpoint, { item_id: itemId });
      }

      alert(successMessage);
      if (actionType === "remove") {
        setFailedItems(failedItems.filter(item => item.id !== itemId));
      }
    } catch (error) {
      console.error(`Error performing ${actionType} action on item:`, error);
      alert(`Failed to ${actionType} item`);
    }
  };

  return <ItemsList title="Failed Items" items={failedItems} actions={actions} onAction={handleAction} />;
};

export default FailedItems;
