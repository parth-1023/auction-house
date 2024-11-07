import pg from 'pg';
import middy from '@middy/core';
import sellerAuthMiddleware from './sellerMiddleware.mjs';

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

export const baseHandler = async (event) => {
    // const { itemId } = JSON.parse(event.body).item_id;
    const itemId = parseInt(JSON.parse(event.body).item_id, 10);


    try {
        // Verify that the item exists before deleting
        const itemResult = await pool.query(
            "SELECT * FROM auction_house.items WHERE item_id = $1",
            [itemId]
        );

        if (itemResult.rows.length === 0) {
            return {
                statusCode: 404,
                headers: { 
                    "Access-Control-Allow-Headers": "Content-Type,Authorization", 
                    "Access-Control-Allow-Origin": "*",
                    "Access-Control-Allow-Methods": "OPTIONS,POST,GET,DELETE" 
                },
                body: JSON.stringify({ msg: 'Item not found' }),
            };
        }

        // Delete the item from the database
        await pool.query(
            "DELETE FROM auction_house.items WHERE item_id = $1",
            [itemId]
        );

    } catch (error) {
        console.error("Error deleting item:", error);
        return {
            statusCode: 500,
            headers: { 
                "Access-Control-Allow-Headers": "Content-Type,Authorization", 
                "Access-Control-Allow-Origin": "*",
                "Access-Control-Allow-Methods": "OPTIONS,POST,GET,DELETE" 
            },
            body: JSON.stringify({
                msg: 'Internal server error',
                error: error.message
            }),
        };
    }

    return {
        statusCode: 200,
        headers: { 
            "Access-Control-Allow-Headers": "Content-Type,Authorization", 
            "Access-Control-Allow-Origin": "*",
            "Access-Control-Allow-Methods": "OPTIONS,POST,GET,DELETE" 
        },
        body: JSON.stringify({
            msg: 'Item successfully deleted',
            success: true
        }),
    };
};

// Wrap the handler with Middy and use the sellerAuthMiddleware
export const handler = middy(baseHandler).use(sellerAuthMiddleware());