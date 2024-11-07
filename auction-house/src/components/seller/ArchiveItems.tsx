import React, { useEffect, useState } from 'react';
import ItemsList from './ItemsList';
import apiService from '../../services/apiService';

const ArchiveItems = () => {
  const [archiveItems, setArchiveItems] = useState([]);

  useEffect(() => {
    apiService.get('/seller/reviewItems').then((response) => {
      console.log("Archived Items Data:", response.items.archive_items); // Log to confirm structure

      // Map `archive_items` to include `id` (or `item_id`), if provided by backend
      const items = (response.items.archive_items || []).map(item => ({
        id: item.id,               // Assuming `id` or `item_id` is present
        name: item.name,           // Assuming `name` is a direct property
        image_url: item.image_url, // Assuming `image_url` is a direct property
        description: item.description // Assuming `description` is a direct property
      }));
      setArchiveItems(items);
    }).catch(error => {
      console.error("Error fetching archive items:", error);
    });
  }, []);

  return <ItemsList title="Archived Items" items={archiveItems} actions={undefined} onAction={undefined} />;
};

export default ArchiveItems;
