import React, { useEffect, useState } from 'react';
import ItemsList from './ItemsList';
import apiService from '../../services/apiService';
import Snackbar from '@mui/material/Snackbar';
import MuiAlert from '@mui/material/Alert';
import { init } from 'next/dist/compiled/webpack/webpack';


const FailedItems = () => {
  const [failedItems, setFailedItems] = useState([]);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    apiService.get('/seller/reviewItems').then((response) => {
      console.log("Failed Items Data:", response.items.failed_items);

      const items = response.items.failed_items.map(item => ({
        id: item.id,
        name: item.name,
        image_url: item.image_url,
        description: item.description,
        highest_bid: item.highest_bid,
        is_buy_now: item.is_buy_now,
        initial_price: item.initial_price,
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
        setError("Edit functionality not yet implemented");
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

      setSuccessMessage(successMessage);
      if (actionType === "remove") {
        setFailedItems(failedItems.filter(item => item.id !== itemId));
      }
    } catch (error) {
      console.error(`Error performing ${actionType} action on item:`, error);
      setError(`Failed to ${actionType} item`);
    }
  };

  const handleCloseSnackbar = () => {
    setError('');
    setSuccessMessage('');
  };


  return (<div><ItemsList title="Failed Items" items={failedItems} actions={actions} onAction={handleAction} />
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

export default FailedItems;
