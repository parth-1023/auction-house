import React, { useEffect, useState } from 'react';
import ItemsList from './ItemsList';
import apiService from '../../services/apiService';
import Snackbar from '@mui/material/Snackbar';
import MuiAlert from '@mui/material/Alert';


const CompleteItems = () => {
  const [completeItems, setCompleteItems] = useState([]);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    apiService.get('/seller/reviewItems').then((response) => {
      console.log("Full API Response:", response);
      console.log("All Items from API:", response.data?.items);
      console.log("Complete Items Data:", response.items.completed_items);

      const items = response.items.completed_items.map(item => ({
        id: item.id,
        name: item.name,
        image_url: item.image_url,
        description: item.description,
        highest_bid: item.highest_bid,
        is_buy_now: item.is_buy_now,
        initial_price: item.initial_price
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

        await apiService.post('/seller/fulfill_item', { item_id: itemId });
        alert("Order fulfilled successfully, Item moved to Archived items");
      } catch (error) {
        console.error("Error fulfilling order:", error);
        alert("Failed to fulfill order");
      }
    }
  };
  const handleCloseSnackbar = () => {
    setError('');
    setSuccessMessage('');
  };


  return (<div><ItemsList title="Complete Items" items={completeItems} actions={actions} onAction={handleAction} />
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

export default CompleteItems;
