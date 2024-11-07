const fetchAndCategorizeItems = async (pool) => {
    try {
        const result = await pool.query(
            'SELECT item_id, name, image_url, description, status FROM auction_house.items;'
        );

        const items = {
            active_items: [],
            inactive_items: [],
            completed_items: [],
            failed_items: [],
            frozen_items: [],
            archive_items: [],
        };

        result.rows.forEach((row) => {
            const item = [row.name, row.image_url, row.description];
            switch (row.status) {
                case 'active':
                    items.active_items.push(item);
                    break;
                case 'inactive':
                    items.inactive_items.push(item);
                    break;
                case 'completed':
                    items.completed_items.push(item);
                    break;
                case 'failed':
                    items.failed_items.push(item);
                    break;
                case 'frozen':
                    items.frozen_items.push(item);
                    break;
                case 'archive':
                    items.archive_items.push(item);
                    break;
                default:
                    break;
            }
        });

        return items;
    } catch (error) {
        console.error('Error fetching items:', error);
        throw new Error('Error fetching items from the database');
    }
};

export default fetchAndCategorizeItems;
