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
  is_buy_now: boolean;
  initial_price: number;
}

interface ArchiveItemsProps {
  refreshKey: number;
  searchQuery: string;
}

const ArchiveItems: React.FC<ArchiveItemsProps> = ({ refreshKey, searchQuery }) => {
  const [archiveItems, setArchiveItems] = useState<Item[]>([]);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  // Fetch Archived Items
  const fetchArchiveItems = async () => {
    try {
      const response = await apiService.get('/seller/reviewItems');
      console.log('Archived Items Data:', response.items.archive_items);

      const items = (response.items.archive_items || []).map((item: Item) => ({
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
      setArchiveItems(filteredItems);
    } catch (err) {
      console.error('Error fetching archive items:', err);
      setError('Failed to fetch archived items.');
    }
  };

  // Effect Triggered by Refresh or Search Query Change
  useEffect(() => {
    fetchArchiveItems();
  }, [refreshKey, searchQuery]);

  // Snackbar Close
  const handleCloseSnackbar = () => {
    setError('');
    setSuccessMessage('');
  };

  return (
    <div>
      <ItemsList
        title="Archived Items"
        items={archiveItems}
        actions={undefined}
        onAction={undefined}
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

export default ArchiveItems;
