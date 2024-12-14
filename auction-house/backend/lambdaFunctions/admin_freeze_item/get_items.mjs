const fetchAndCategorizeItems = async (pool) => {
    try {
        const active = "active"
        const frozen = "frozen"
        const result = await pool.query(
            "SELECT item_id, name, image_url, description, status FROM auction_house.items WHERE status = $1 OR status = $2;",
            [active,frozen]
        );

        const items = {
            active_items: [],
            frozen_items: []
        };

        result.rows.forEach((row) => {
            const item = row.name;
            switch (row.status) {
                case 'active':
                    items.active_items.push(item);
                    break;
                case 'frozen':
                    items.frozen_items.push(item);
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