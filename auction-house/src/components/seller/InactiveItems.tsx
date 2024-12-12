import React, { useEffect, useState } from 'react';
import ItemsList from './ItemsList';
import apiService from '../../services/apiService';
import { useRouter } from 'next/navigation';
import Snackbar from '@mui/material/Snackbar';
import MuiAlert from '@mui/material/Alert';

const InactiveItems = () => {
  const [inactiveItems, setInactiveItems] = useState([]);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const router = useRouter();

  useEffect(() => {
    apiService.get('/seller/reviewItems')
      .then((response) => {
        console.log("Updated Inactive Items Data:", response.items.inactive_items);

        const items = response.items.inactive_items.map(item => ({
          id: item.id,
          name: item.name,
          image_url: item.image_url,
          description: item.description,
          initial_price: item.initial_price,
          expiration_date: item.expiration_date,
          highest_bid: item.highest_bid,
          is_buy_now: item.is_buy_now
        }));
        setInactiveItems(items);
      })
      .catch(error => {
        console.error("Error fetching inactive items:", error);
        setError('Error fetching inactive items');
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
    let successMsg = "";

    switch (actionType) {
      case "publish":
        endpoint = "seller/publishItem";
        successMsg = "Item published successfully";
        break;
      case "archive":
        endpoint = "seller/archiveItem";
        successMsg = "Item archived successfully";
        break;
      case "remove":
        endpoint = `seller/itemRemove?item_id=${itemId}`;
        successMsg = "Item removed successfully";
        break;
      case "edit":
        endpoint = "seller/editItem";
        successMsg = "Item edited successfully";
        localStorage.setItem('item_body', JSON.stringify(inactiveItems.find(item => item.id === itemId)));
        router.push('/pages/editItem');
        return;
      default:
        return;
    }

    try {
      console.log("Sending payload:", { item_id: itemId });

      if (actionType === "remove") {
        await apiService.deleteRequest(endpoint);
        setInactiveItems(inactiveItems.filter(item => item.id !== itemId));
      } else {
        await apiService.post(endpoint, { item_id: itemId });
      }

      setSuccessMessage(successMsg);
    } catch (error) {
      console.error(`Error performing ${actionType} action on item:`, error);
      setError(`Failed to ${actionType} item`);
    }
  };

  const handleCloseSnackbar = () => {
    setError('');
    setSuccessMessage('');
  };

  return (
    <div>
      <ItemsList title="Inactive Items" items={inactiveItems} actions={actions} onAction={handleAction} />

      {/* Success Snackbar */}
      <Snackbar open={!!successMessage} autoHideDuration={6000} onClose={handleCloseSnackbar} anchorOrigin={{ vertical: 'top', horizontal: 'center' }}>
        <MuiAlert onClose={handleCloseSnackbar} severity="success" sx={{ width: '100%' }}>
          {successMessage}
        </MuiAlert>
      </Snackbar>

      {/* Error Snackbar */}
      <Snackbar open={!!error} autoHideDuration={6000} onClose={handleCloseSnackbar} anchorOrigin={{ vertical: 'top', horizontal: 'center' }}>
        <MuiAlert onClose={handleCloseSnackbar} severity="error" sx={{ width: '100%' }}>
          {error}
        </MuiAlert>
      </Snackbar>
    </div>
  );
};

export default InactiveItems;
