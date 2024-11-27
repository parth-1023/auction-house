import middy from '@middy/core';
import pg from 'pg';
import sellerAuthMiddleware from './sellerMiddleware.mjs';

const { Pool } = pg;

// Database configuration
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
    let response = {};

    try {
        // Parse the item_id from the event body
        const { item_id } = JSON.parse(event.body);

        if (!item_id) {
            return {
                statusCode: 400,
                headers: {
                    "Access-Control-Allow-Headers": "Content-Type",
                    "Access-Control-Allow-Origin": "*",
                    "Access-Control-Allow-Methods": "OPTIONS,POST,GET"
                },
                body: JSON.stringify({
                    success: false,
                    message: 'Item ID is missing',
                }),
            };
        }

        console.log(`Item ID received for fulfillment: ${item_id}`);

        // Check if the item exists in the database
        const checkResult = await pool.query(
            'SELECT * FROM auction_house.items WHERE item_id = $1;',
            [item_id]
        );

        if (checkResult.rowCount === 0) {
            return {
                statusCode: 404,
                headers: {
                    "Access-Control-Allow-Headers": "Content-Type",
                    "Access-Control-Allow-Origin": "*",
                    "Access-Control-Allow-Methods": "OPTIONS,POST,GET"
                },
                body: JSON.stringify({
                    success: false,
                    message: 'Item not found',
                }),
            };
        }

        // Update the item's status to 'archive'
        await pool.query(
            'UPDATE auction_house.items SET status = $1 WHERE item_id = $2;',
            ['archive', item_id]
        );

        console.log(`Item ${item_id} successfully updated to 'archive'.`);

        // Fetch seller details using authenticated user email
        const sellerResult = await pool.query(
            "SELECT seller_id FROM auction_house.sellers WHERE email = $1;",
            [event.userEmail]
        );

        if (sellerResult.rows.length === 0) {
            return {
                statusCode: 404,
                headers: {
                    "Access-Control-Allow-Headers": "Content-Type,Authorization",
                    "Access-Control-Allow-Origin": "*",
                    "Access-Control-Allow-Methods": "OPTIONS,POST,GET"
                },
                body: JSON.stringify({
                    success: false,
                    message: 'Seller not found',
                }),
            };
        }

        const sellerId = parseInt(sellerResult.rows[0].seller_id, 10);

        console.log(`Fetching updated items for seller ID: ${sellerId}`);

        // Fetch and categorize updated items for the seller
        const updatedItems = await fetchAndCategorizeItems(pool, sellerId);

        response = {
            statusCode: 200,
            headers: {
                "Access-Control-Allow-Headers": "Content-Type",
                "Access-Control-Allow-Origin": "*",
                "Access-Control-Allow-Methods": "OPTIONS,POST,GET"
            },
            body: JSON.stringify({
                success: true,
                items: updatedItems,
                message: 'Item archived successfully',
            }),
        };
    } catch (error) {
        console.error('Error during fulfillment:', error);

        response = {
            statusCode: 500,
            headers: {
                "Access-Control-Allow-Headers": "Content-Type",
                "Access-Control-Allow-Origin": "*",
                "Access-Control-Allow-Methods": "OPTIONS,POST,GET"
            },
            body: JSON.stringify({
                success: false,
                message: 'An error occurred while fulfilling the order',
                error: error.message,
            }),
        };
    }

    return response;
};

// Wrap the handler with Middy and use the sellerAuthMiddleware
export const handler = middy(baseHandler).use(sellerAuthMiddleware());
