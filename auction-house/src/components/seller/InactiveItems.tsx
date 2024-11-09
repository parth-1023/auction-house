import React, { useEffect, useState } from 'react';
import ItemsList from './ItemsList';
import apiService from '../../services/apiService';
import { useRouter } from 'next/navigation';

const InactiveItems = () => {
  const [inactiveItems, setInactiveItems] = useState([]);
  const router = useRouter();

  useEffect(() => {
    apiService.get('/seller/reviewItems').then((response) => {
      console.log("Updated Inactive Items Data:", response.items.inactive_items);
      console.log("Updated Inactive Items Data:", response.items.inactive_items);

      const items = response.items.inactive_items.map(item => ({
        id: item.id,
        name: item.name,
        image_url: item.image_url,
        description: item.description,
        initial_price: item.initial_price,
        expiration_date: item.expiration_date,
      }));
      setInactiveItems(items);
    }).catch(error => {
      console.error("Error fetching inactive items:", error);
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
        endpoint = `/seller/itemRemove?item_id=${itemId}`;
        successMessage = "Item removed successfully";
        break;
      case "edit":
        // alert("Edit functionality not yet implemented");
        endpoint = "/seller/editItem";
        successMessage = "Item Edited successfully";
        localStorage.setItem('item_body', JSON.stringify(inactiveItems.filter(item => item.id == itemId)));
        router.push('/pages/editItem');
        break;
      default:
        return;
    }

    try {
      console.log("Sending payload:", { item_id: itemId });

      console.log("Sending payload:", { item_id: itemId });

      if (actionType === "remove") {
        await apiService.deleteRequest(endpoint);
      } else {
        await apiService.post(endpoint, { item_id: itemId });
      }
      alert(successMessage);

      if (actionType === "remove") {
        setInactiveItems(inactiveItems.filter(item => item.id !== itemId));
      }
    } catch (error) {
      console.error(`Error performing ${actionType} action on item:`, error);
      alert(`Failed to ${actionType} item`);
    }
  };

  return <ItemsList title="Inactive Items" items={inactiveItems} actions={actions} onAction={handleAction} />;
};

export default InactiveItems;
