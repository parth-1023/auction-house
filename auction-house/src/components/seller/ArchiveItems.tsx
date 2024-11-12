import React, { useEffect, useState } from 'react';
import ItemsList from './ItemsList';
import apiService from '../../services/apiService';

const ArchiveItems = () => {
  const [archiveItems, setArchiveItems] = useState([]);

  useEffect(() => {
    apiService.get('/seller/reviewItems').then((response) => {
      console.log("Archived Items Data:", response.items.archive_items);
      const items = (response.items.archive_items || []).map(item => ({
        id: item.id,
        name: item.name,
        image_url: item.image_url,
        description: item.description,
        highest_bid: item.highest_bid
      }));
      setArchiveItems(items);
    }).catch(error => {
      console.error("Error fetching archive items:", error);
    });
  }, []);

  return <ItemsList title="Archived Items" items={archiveItems} actions={undefined} onAction={undefined} />;
};

export default ArchiveItems;
