import React, { useEffect, useState } from 'react';
import ItemsList from './ItemsList';
import apiService from '../../services/apiService';
import Snackbar from '@mui/material/Snackbar';
import MuiAlert from '@mui/material/Alert';


const ArchiveItems = () => {
  const [archiveItems, setArchiveItems] = useState([]);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    apiService.get('/seller/reviewItems').then((response) => {
      console.log("Archived Items Data:", response.items.archive_items);
      const items = (response.items.archive_items || []).map(item => ({
        id: item.id,
        name: item.name,
        image_url: item.image_url,
        description: item.description,
        highest_bid: item.highest_bid,
        is_buy_now: item.is_buy_now,
        initial_price: item.initial_price,
      }));
      setArchiveItems(items);
    }).catch(error => {
      console.error("Error fetching archive items:", error);
    });
  }, []);

  const handleCloseSnackbar = () => {
    setError('');
    setSuccessMessage('');
  };

  return (<div><ItemsList title="Archived Items" items={archiveItems} actions={undefined} onAction={undefined} />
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

export default ArchiveItems;
