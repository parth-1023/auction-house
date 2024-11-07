import React, { useEffect, useState } from 'react';
import ItemsList from './ItemsList';
import apiService from '../../services/apiService';
import CircularWithValueLabel from '../loader';

const ActiveItems = () => {
  const [activeItems, setActiveItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiService.get('/seller/reviewItems').then((response) => {
      console.log("Active Items Data:", response.items.active_items);


      const items = response.items.active_items.map(item => ({
        id: item.id,
        name: item.name,
        image_url: item.image_url,
        description: item.description
      }));
      setActiveItems(items);
    }).catch(error => {
      console.error("Error fetching active items:", error);
    });
  }, []);

  // Define actions specific to active items
  const actions = [
    { type: 'unpublish', text: 'Unpublish' },
  ];

  // Action handler for unpublishing an item
  const handleAction = async (itemId, actionType) => {
    if (actionType === 'unpublish') {
      try {
        console.log("Unpublishing item with id:", itemId);

        await apiService.post('/seller/unpublishItem', { item_id: itemId });
        alert("Item unpublished successfully");
        setActiveItems(activeItems.filter(item => item.id !== itemId));
      } catch (error) {
        console.error("Error unpublishing item:", error);
        alert("Failed to unpublish item");
      }
    }
  };

  // return (
  //   <div className='flex justify-center'>
  //     {loading ? (
  //       <CircularWithValueLabel />
  //     ) : (
  //       <ItemsList title="Active Items" items={activeItems} actions={actions} onAction={handleAction} />
  //     )}
  //   </div>
  // );
  return (<ItemsList title="Active Items" items={activeItems} actions={actions} onAction={handleAction} />);
};

export default ActiveItems;
