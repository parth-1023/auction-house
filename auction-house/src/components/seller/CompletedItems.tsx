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

interface CompleteItemsProps {
  refreshKey: number;
  searchQuery: string;
}

const CompleteItems: React.FC<CompleteItemsProps> = ({ refreshKey, searchQuery }) => {
  const [completeItems, setCompleteItems] = useState<Item[]>([]);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    apiService.get('/seller/reviewItems').then((response) => {
      console.log("Full API Response:", response);
      console.log("All Items from API:", response.data?.items);
      // Fetch Completed Items
      const fetchCompleteItems = async () => {
        try {
          const response = await apiService.get('/seller/reviewItems');
          console.log("Complete Items Data:", response.items.completed_items);

          const items = response.items.completed_items.map((item: Item) => ({
            id: item.id,
            name: item.name,
            image_url: item.image_url,
            description: item.description,
            highest_bid: item.highest_bid,
            is_buy_now: item.is_buy_now,
            initial_price: item.initial_price
        highest_bid: item.highest_bid,
          }));

          // Apply Search Filter
          const filteredItems = items.filter((item) =>
            item.name.toLowerCase().includes(searchQuery.toLowerCase())
          );
          setCompleteItems(filteredItems);
        } catch (err) {
          console.error("Error fetching completed items:", err);
          setError("Failed to fetch completed items.");
        }
      };

      // Trigger Fetch on Mount or Refresh
      useEffect(() => {
        fetchCompleteItems();
      }, [refreshKey, searchQuery]);

      // Item Actions
      const actions = [{ type: 'fulfill', text: 'Fulfill' }];

      // Handle Fulfill Action
      const handleAction = async (itemId: number, actionType: string) => {
        if (actionType === 'fulfill') {
          try {
            console.log("Fulfilling order for item with id:", itemId);

            await apiService.post('/seller/fulfill_item', { item_id: itemId });
            setSuccessMessage("Order fulfilled successfully. Item moved to Archived items.");
            fetchCompleteItems(); // Refresh after fulfillment
          } catch (err) {
            console.error("Error fulfilling order:", err);
            setError("Failed to fulfill order.");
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
            title="Complete Items"
            items={completeItems}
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

    export default CompleteItems;
