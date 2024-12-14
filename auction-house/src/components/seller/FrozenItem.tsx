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
  status: string;
  is_buy_now: boolean;
  initial_price: number;
}

interface FrozenItemsProps {
  refreshKey: number;
  searchQuery: string;
}

const FrozenItems: React.FC<FrozenItemsProps> = ({ refreshKey, searchQuery }) => {
  const [frozenItems, setFrozenItems] = useState<Item[]>([]);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  // Fetch Frozen Items
  const fetchFrozenItems = async () => {
    try {
      const response = await apiService.get('/seller/reviewItems');
      console.log('Frozen Items Data:', response.items.frozen_items);

      const items = response.items.frozen_items.map((item: Item) => ({
        id: item.id,
        name: item.name,
        image_url: item.image_url,
        description:
          item.status === 'reqfrozen' ? 'Item is requested to unfreeze' : item.description,
        highest_bid: item.highest_bid,
        status: item.status,
        is_buy_now: item.is_buy_now,
        initial_price: item.initial_price
      }));

      // Apply search filter
      const filteredItems = items.filter((item) =>
        item.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFrozenItems(filteredItems);
    } catch (err) {
      console.error('Error fetching frozen items:', err);
      setError('Failed to fetch frozen items.');
    }
  };

  // Trigger Fetch on Mount, Refresh, or Search Query Change
  useEffect(() => {
    fetchFrozenItems();
  }, [refreshKey, searchQuery]);

  // Item Actions
  const actions = [{ type: 'unfreeze', text: 'Request Unfreeze' }];

  // Handle Item Action
  const handleAction = async (itemId: number, actionType: string) => {
    if (actionType === 'unfreeze') {
      try {
        console.log('Requesting unfreeze for item with id:', itemId);

        await apiService.put('/seller/requestUnfreeze', { item_id: itemId });
        setSuccessMessage('Unfreeze request sent successfully');
        fetchFrozenItems(); // Refresh items after action
      } catch (err) {
        console.error('Error requesting unfreeze:', err);
        setError('Failed to request unfreeze.');
      }
    }
  };

  // Snackbar Close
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

      {/* Success Snackbar */}
      <Snackbar
        open={!!successMessage}
        autoHideDuration={6000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      >
        <MuiAlert
          onClose={handleCloseSnackbar}
          severity="success"
          sx={{ width: '100%' }}
        >
          {successMessage}
        </MuiAlert>
      </Snackbar>

      {/* Error Snackbar */}
      <Snackbar
        open={!!error}
        autoHideDuration={6000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      >
        <MuiAlert
          onClose={handleCloseSnackbar}
          severity="error"
          sx={{ width: '100%' }}
        >
          {error}
        </MuiAlert>
      </Snackbar>
    </div>
  );
};

export default FrozenItems;
