import pg from 'pg';

const { Pool } = pg;

const dbConfig = {
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: 5432,
    ssl: true
};

const pool = new Pool(dbConfig);

export const handler = async (event) => {
    let response = {}
    try {
        const result = await pool.query(
            'SELECT item_id, name, image_url, description, status, highest_bid FROM auction_house.items;');
        
        const items = {
            active_items: [],
            frozen_items: [],
        };

        result.rows.forEach((row) => {
            const item = {
                id: row.item_id,       
                name: row.name,
                image_url: row.image_url,
                description: row.description,
                highest_bid:row.highest_bid
            };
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

        response = {
            statusCode: 200,
            headers: {
                "Access-Control-Allow-Headers": "Content-Type",
                "Access-Control-Allow-Origin": "*",
                "Access-Control-Allow-Methods": "OPTIONS,POST,GET"
            },
            body: JSON.stringify({
                success: true,
                headers: {
                    "Access-Control-Allow-Headers": "Content-Type",
                    "Access-Control-Allow-Origin": "*",
                    "Access-Control-Allow-Methods": "OPTIONS,POST,GET"
                },
                items,
            }),
        };
        
    } catch (error) {
        console.error('Error querying database:', error);
        response = {
            statusCode: 500,
            headers: {
                "Access-Control-Allow-Headers": "Content-Type",
                "Access-Control-Allow-Origin": "*",
                "Access-Control-Allow-Methods": "OPTIONS,POST,GET"
            },
            body: JSON.stringify({
                success: false,
                message: 'An error occurred while fetching data from the database',
                error: error.message,
            }),
        };
    }
    
    return response;
};
