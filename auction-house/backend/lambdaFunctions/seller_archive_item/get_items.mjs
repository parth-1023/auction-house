const fetchAndCategorizeItems = async (pool, sellerId) => {
    try {
        
        const result = await pool.query(
            "SELECT item_id, name, image_url, description, status FROM auction_house.items WHERE seller_id = $1;",
            [sellerId]
        );

        const items = {
            active_items: [],
            inactive_items: [],
            failed_items: []
        };

        result.rows.forEach((row) => {
            const item = row.name;
            switch (row.status) {
                case 'active':
                    items.active_items.push(item);
                    break;
                case 'inactive':
                    items.inactive_items.push(item);
                    break;
                case 'failed':
                    items.failed_items.push(item);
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
