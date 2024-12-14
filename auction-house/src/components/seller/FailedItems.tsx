import React, { useEffect, useState } from 'react';
import ItemsList from './ItemsList';
import apiService from '../../services/apiService';
import { useRouter } from 'next/navigation';
import Snackbar from '@mui/material/Snackbar';
import MuiAlert from '@mui/material/Alert';

interface Item {
  id: number;
  name: string;
  image_url: string;
  description: string;
  initial_price: number;
  expiration_date: string;
  highest_bid: number;
  is_buy_now: boolean;
}

interface FailedItemsProps {
  refreshKey: number;
  searchQuery: string;
}

const FailedItems: React.FC<FailedItemsProps> = ({ refreshKey, searchQuery }) => {
  const [failedItems, setFailedItems] = useState<Item[]>([]);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const router = useRouter();

  // Fetch Failed Items
  const fetchFailedItems = async () => {
    try {
      const response = await apiService.get('/seller/reviewItems');
      console.log('Failed Items Data:', response.items.failed_items);

      const items = response.items.failed_items.map((item: Item) => ({
        id: item.id,
        name: item.name,
        image_url: item.image_url,
        description: item.description,
        highest_bid: item.highest_bid,
        is_buy_now: item.is_buy_now,
        initial_price: item.initial_price,
      }));

      // Apply search filter
      const filteredItems = items.filter((item) =>
        item.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFailedItems(filteredItems);
    } catch (err) {
      console.error('Error fetching failed items:', err);
      setError('Error fetching failed items.');
    }
  };

  // Effect Triggered by Refresh or Search Query
  useEffect(() => {
    fetchFailedItems();
  }, [refreshKey, searchQuery]);

  // Item Actions
  const actions = [
    { type: 'edit', text: 'Edit' },
    { type: 'remove', text: 'Remove' },
    { type: 'publish', text: 'Publish' },
    { type: 'archive', text: 'Archive' },
  ];

  // Handle Item Action
  const handleAction = async (itemId: number, actionType: string) => {
    let endpoint = '';
    let successMsg = '';

    switch (actionType) {
      case 'publish':
        endpoint = '/seller/publishItem';
        successMsg = 'Item published successfully';
        break;
      case 'archive':
        endpoint = '/seller/archiveItem';
        successMsg = 'Item archived successfully';
        break;
      case 'remove':
        endpoint = `/seller/itemRemove?item_id=${itemId}`;
        successMsg = 'Item removed successfully';
        break;
      case 'edit':
        localStorage.setItem(
          'item_body',
          JSON.stringify(failedItems.find((item) => item.id === itemId))
        );
        router.push('/pages/editItem');
        return; // Stop execution after navigation
      default:
        return;
    }

    try {
      console.log(`Performing ${actionType} action for item with id:`, itemId);

      if (actionType === 'remove') {
        await apiService.deleteRequest(endpoint);
        setFailedItems(failedItems.filter((item) => item.id !== itemId));
      } else {
        await apiService.post(endpoint, { item_id: itemId });
        fetchFailedItems(); // Refresh after action
      }

      setSuccessMessage(successMsg);
    } catch (err) {
      console.error(`Error performing ${actionType} action on item:`, err);
      setError(`Failed to ${actionType} item.`);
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
        title="Failed Items"
        items={failedItems}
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

export default FailedItems;
