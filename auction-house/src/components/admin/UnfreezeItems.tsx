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

const UnfreezeItems = () => {
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [frozenItems, setFrozenItems] = useState<Item[]>([]);

  useEffect(() => {
    apiService.get('/admin/review_items')
      .then((response) => {
        const items = response.items.frozen_items.map((item: Item) => ({
          id: item.id,
          name: item.name,
          image_url: item.image_url,
          description: item.description,
          highest_bid: item.highest_bid,
        }));
        setFrozenItems(items);
      })
      .catch(error => {
        console.error("Error fetching frozen items:", error);
        setError("Failed to fetch frozen items");
      });
  }, []);

  const actions = [
    { type: 'unfreeze', text: 'Unfreeze Item' },
  ];

  const handleAction = async (itemId: number, actionType: string) => {
    if (actionType === 'unfreeze') {
      try {
        await apiService.post('/admin/unfreezeItems', { item_id: itemId });
        setSuccessMessage("Item unfrozen successfully");
        setFrozenItems(frozenItems.filter(item => item.id !== itemId));
      } catch (error) {
        setError("Failed to unfreeze item");
        console.error("Error unfreezing item:", error);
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
        title="Frozen Items"
        items={frozenItems}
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

export default UnfreezeItems;