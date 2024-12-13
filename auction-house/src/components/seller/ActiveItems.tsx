import React, { useEffect, useState } from 'react';
import ItemsList from './ItemsList';
import apiService from '../../services/apiService';
import Snackbar from '@mui/material/Snackbar';
import MuiAlert from '@mui/material/Alert';


const ActiveItems = () => {
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [activeItems, setActiveItems] = useState([]);

  useEffect(() => {
    apiService.get('/seller/reviewItems').then((response) => {
      console.log("Active Items Data:", response.items.active_items);


      interface Item {
        id: number;
        name: string;
        image_url: string;
        description: string;
        highest_bid: number;
        is_buy_now: boolean;
        initial_price: number;
      }

      const items = response.items.active_items.map((item: Item) => ({
        id: item.id,
        name: item.name,
        image_url: item.image_url,
        description: item.description,
        highest_bid: item.highest_bid,
        is_buy_now: item.is_buy_now,
        initial_price: item.initial_price
      }));
      setActiveItems(items);
    }).catch(error => {
      console.error("Error fetching active items:", error);
    });
  }, []);

  const actions = [
    { type: 'unpublish', text: 'Unpublish' },
  ];

  const handleAction = async (itemId: number, actionType: string) => {
    if (actionType === 'unpublish') {
      try {
        console.log("Unpublishing item with id:", itemId);

        await apiService.post('/seller/unpublishItem', { item_id: itemId });
        setSuccessMessage("Item unpublished successfully");
        setActiveItems(activeItems.filter(item => item.id !== itemId));
      } catch (error) {
        setError(`Cannot Unpublish Item, Active bids present ${error}`);
      }
    }
  };

  const handleCloseSnackbar = () => {
    setError('');
    setSuccessMessage('');
  };

  return (<div>
    <ItemsList title="Active Items" items={activeItems} actions={actions} onAction={handleAction} />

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

export default ActiveItems;
