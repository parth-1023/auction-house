import React, { useEffect, useState } from 'react';
import ItemsList from './ItemsList';
import apiService from '../../services/apiService';
import Snackbar from '@mui/material/Snackbar';
import MuiAlert from '@mui/material/Alert';

interface ActiveItemsProps {
  refreshKey: number;
  searchQuery: string;
}

interface Item {
  id: number;
  name: string;
  image_url: string;
  description: string;
  highest_bid: number;
  is_buy_now: boolean;
  initial_price: number;
}

const ActiveItems: React.FC<ActiveItemsProps> = ({ refreshKey, searchQuery }) => {
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [activeItems, setActiveItems] = useState<Item[]>([]);

  // Fetch Active Items
  const fetchActiveItems = async () => {
    try {
      const response = await apiService.get('/seller/reviewItems');
      const items = response.items.active_items.map((item: Item) => ({
        id: item.id,
        name: item.name,
        image_url: item.image_url,
        description: item.description,
        highest_bid: item.highest_bid,
        is_buy_now: item.is_buy_now,
        initial_price: item.initial_price
      }));

      // Filter items based on the search query
      const filteredItems = items.filter((item) =>
        item.name.toLowerCase().includes(searchQuery.toLowerCase())
      );

      setActiveItems(filteredItems);
    } catch (err) {
      console.error("Error fetching active items:", err);
      setError("Failed to fetch active items.");
    }
  };

  // Effect to trigger fetch on refreshKey or searchQuery change
  useEffect(() => {
    fetchActiveItems();
  }, [refreshKey, searchQuery]);

  // Unpublish Action
  const handleAction = async (itemId: number, actionType: string) => {
    if (actionType === 'unpublish') {
      try {
        await apiService.post('/seller/unpublishItem', { item_id: itemId });
        setSuccessMessage("Item unpublished successfully");
        setActiveItems(activeItems.filter(item => item.id !== itemId));
      } catch (err) {
        console.error("Error unpublishing item:", err);
        setError("Cannot unpublish item. Active bids present.");
      }
    }
  };

  // Snackbar Close Handler
  const handleCloseSnackbar = () => {
    setError('');
    setSuccessMessage('');
  };

  return (
    <div>
      <ItemsList title="Active Items" items={activeItems} actions={[{ type: 'unpublish', text: 'Unpublish' }]} onAction={handleAction} />

      {/* Success Snackbar */}
      <Snackbar
        open={!!successMessage}
        autoHideDuration={6000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      >
        <MuiAlert onClose={handleCloseSnackbar} severity="success" sx={{ width: '100%' }}>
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
        <MuiAlert onClose={handleCloseSnackbar} severity="error" sx={{ width: '100%' }}>
          {error}
        </MuiAlert>
      </Snackbar>
    </div>
  );
};

export default ActiveItems;
