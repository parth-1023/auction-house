import React, { useEffect, useState } from 'react';
import ItemsList from './ItemsList';
import apiService from '../../services/apiService';
import Snackbar from '@mui/material/Snackbar';
import MuiAlert from '@mui/material/Alert';

const FrozenItems = () => {
  const [frozenItems, setFrozenItems] = useState([]);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const fetchFrozenItems = () => {
    apiService.get('/seller/reviewItems').then((response) => {
      console.log("Frozen Items Data:", response.items.frozen_items);

      const items = response.items.frozen_items.map(item => ({
        id: item.id,
        name: item.name,
        image_url: item.image_url,
        description: item.status === 'reqfrozen' ? 'Item is requested to unfreeze' : item.description,
        highest_bid: item.highest_bid,
        status: item.status,
        is_buy_now: item.is_buy_now,
        initial_price: item.initial_price
      }));
      setFrozenItems(items);
    }).catch((error) => {
      setError(`Error fetching frozen items: ${error}`);
    });
  };

  useEffect(() => {
    fetchFrozenItems();
  }, []);

  const actions = [
    { type: 'unfreeze', text: 'Request Unfreeze' },
  ];

  const handleAction = async (itemId, actionType) => {
    if (actionType === 'unfreeze') {
      try {
        console.log("Requesting unfreeze for item with id:", itemId);

        await apiService.put('/seller/requestUnfreeze', { item_id: itemId });
        setSuccessMessage("Unfreeze request sent successfully");
        fetchFrozenItems(); // Refresh the list of frozen items
      } catch (error) {
        console.error("Error requesting unfreeze:", error);
        setError("Failed to request unfreeze");
      }
    }
  };

  const handleCloseSnackbar = () => {
    setError('');
    setSuccessMessage('');
  };

  return (
    <div>
      <ItemsList title="Frozen Items" items={frozenItems} actions={actions} onAction={handleAction} />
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

export default FrozenItems;
