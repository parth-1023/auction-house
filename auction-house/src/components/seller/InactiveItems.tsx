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
  is_buy_now: number;
}

interface InactiveItemsProps {
  refreshKey: number;
  searchQuery: string;
}

const InactiveItems: React.FC<InactiveItemsProps> = ({ refreshKey, searchQuery }) => {
  const [inactiveItems, setInactiveItems] = useState<Item[]>([]);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const router = useRouter();

  // Fetch Inactive Items
  const fetchInactiveItems = async () => {
    try {
      const response = await apiService.get('/seller/reviewItems');
      const items = response.items.inactive_items.map((item: Item) => ({
        id: item.id,
        name: item.name,
        image_url: item.image_url,
        description: item.description,
        initial_price: item.initial_price,
        expiration_date: item.expiration_date,
        highest_bid: item.highest_bid,
        is_buy_now: item.is_buy_now,
      }));

      // Filter items based on searchQuery
      const filteredItems = items.filter((item) =>
        item.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setInactiveItems(filteredItems);
    } catch (err) {
      console.error('Error fetching inactive items:', err);
      setError('Error fetching inactive items.');
    }
  };

  // Effect Triggered by Refresh or Search Query Change
  useEffect(() => {
    fetchInactiveItems();
  }, [refreshKey, searchQuery]);

  const actions = [
    { type: 'edit', text: 'Edit' },
    { type: 'remove', text: 'Remove' },
    { type: 'publish', text: 'Publish' },
    { type: 'archive', text: 'Archive' },
  ];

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
          JSON.stringify(inactiveItems.find((item) => item.id === itemId))
        );
        router.push('/pages/editItem');
        return; // Prevent further action
      default:
        return;
    }

    try {
      if (actionType === 'remove') {
        await apiService.deleteRequest(endpoint);
        setInactiveItems(inactiveItems.filter((item) => item.id !== itemId));
      } else {
        await apiService.post(endpoint, { item_id: itemId });
        fetchInactiveItems(); // Refresh after action
      }

      setSuccessMessage(successMsg);
    } catch (err) {
      console.error(`Error performing ${actionType} action on item:`, err);
      setError(`Failed to ${actionType} item.`);
    }
  };

  const handleCloseSnackbar = () => {
    setError('');
    setSuccessMessage('');
  };

  return (
    <div>
      <ItemsList
        title="Inactive Items"
        items={inactiveItems}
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

export default InactiveItems;
