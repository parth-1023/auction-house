'use client';
import React, { useEffect, useState } from 'react';
import ItemsList from './ItemsList';
import apiService from '../../services/apiService';
import Snackbar from '@mui/material/Snackbar';
import MuiAlert from '@mui/material/Alert';

interface Item {
  id: number;
  name: string;
  image_url: string;
  description: string;
  highest_bid: number;
}

const FreezeItems = () => {
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [activeItems, setActiveItems] = useState<Item[]>([]);
  useEffect(() => {
    apiService.get('/admin/review_items')
      .then((response) => {
        console.log(response)
        const items = response.items.active_items.map((item: Item) => ({
          id: item.id,
          name: item.name,
          image_url: item.image_url,
          description: item.description,
          highest_bid: item.highest_bid,
        }));
        setActiveItems(items);
      })
      .catch(error => {
        console.error("Error fetching active items:", error);
        setError("Failed to fetch active items");
      });
  }, []);

  const actions = [
    { type: 'freeze', text: 'Freeze Item' },
  ];

  const handleAction = async (itemId: number, actionType: string) => {
    if (actionType === 'freeze') {
      try {
        await apiService.post('/admin/freezeItem', { item_id: itemId });
        setSuccessMessage("Item frozen successfully");
        setActiveItems(activeItems.filter(item => item.id !== itemId));
      } catch (error) {
        setError("Failed to freeze item");
        console.error("Error freezing item:", error);
      }
    }
  };

  const handleCloseSnackbar = () => {
    setError('');
    setSuccessMessage('');
  };

  return (
    <div>
      <ItemsList
        title="Items Available to Freeze"
        items={activeItems}
        actions={actions}
        onAction={handleAction}
      />

      <Snackbar
        open={!!successMessage}
        autoHideDuration={6000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      >
        <MuiAlert onClose={handleCloseSnackbar} severity="success">
          {successMessage}
        </MuiAlert>
      </Snackbar>

      <Snackbar
        open={!!error}
        autoHideDuration={6000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      >
        <MuiAlert onClose={handleCloseSnackbar} severity="error">
          {error}
        </MuiAlert>
      </Snackbar>
    </div>
  );
};

export default FreezeItems;