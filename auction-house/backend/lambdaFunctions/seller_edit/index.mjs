import middy from '@middy/core';
import pg from 'pg';
import jwt from 'jsonwebtoken';

import sellerAuthMiddleware from './sellerMiddleware.mjs';

const { Pool } = pg;

// Database configuration using environment variables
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
    const item_id = JSON.parse(event.body).item_id
    const item_name = JSON.parse(event.body).item_name
    const description = JSON.parse(event.body).description
    const image_url = JSON.parse(event.body).image_url
    const initial_price = JSON.parse(event.body).initial_price
    const expiration_date = JSON.parse(event.body).expiration_date
    let response = {};

    console.log("Received event with item_id:", item_id);

    // Confirm item existence
    const testQuery = await pool.query(
        "SELECT * FROM auction_house.items WHERE item_id = $1",
        [item_id]
    );
    console.log("Test Query Result:", testQuery.rows);

    if (testQuery.rowCount === 0) {
        return {
            statusCode: 404,
            headers: {
                "Access-Control-Allow-Headers": "Content-Type",
                "Access-Control-Allow-Origin": "*",
                "Access-Control-Allow-Methods": "OPTIONS,POST,GET"
            },
            body: JSON.stringify({
                success: false,
                msg: "Item not found for the specified ID"
            })
        };
    }

    try {
        const result = await pool.query(
            `UPDATE auction_house.items 
                SET name = $1, 
                    description = $2, 
                    initial_price = $3, 
                    image_url = $4, 
                    expiration_date = $5
                WHERE item_id = $6`,
            [item_name, description, initial_price, image_url, expiration_date, item_id]
        );

        if (result.rowCount === 0) {
            console.log("Update failed: Item not found.");
            return {
                statusCode: 404,
                headers: {
                    "Access-Control-Allow-Headers": "Content-Type",
                    "Access-Control-Allow-Origin": "*",
                    "Access-Control-Allow-Methods": "OPTIONS,POST,GET"
                },
                body: JSON.stringify({
                    success: false,
                    msg: "Item not found"
                })
            };
        }

        console.log("Update successful for item_id:", item_id);

        // Fetch inactive and failed items
        const inactiveItemsQuery = await pool.query(
            `SELECT item_id FROM auction_house.items WHERE status = 'inactive'`
        );

        const failedItemsQuery = await pool.query(
            `SELECT item_id FROM auction_house.items WHERE status = 'failed'`
        );

        console.log("Inactive items:", inactiveItemsQuery.rows);
        console.log("Failed items:", failedItemsQuery.rows);

        const inactive_items = inactiveItemsQuery.rows.map(row => row.item_id);
        const failed_items = failedItemsQuery.rows.map(row => row.item_id);

        response = {
            success: true,
            msg: "Item edited successfully",
            inactive_items,
            failed_items
        };

    } catch (error) {
        console.error("Error updating item:", error);
        return {
            statusCode: 500,
             headers: {
                "Access-Control-Allow-Headers": "Content-Type",
                "Access-Control-Allow-Origin": "*",
                "Access-Control-Allow-Methods": "OPTIONS,POST,GET"
            },
            body: JSON.stringify({
                success: false,
                msg: error.message
            })
        };
    }

    return {
        statusCode: 200,
         headers: { 
    "Access-Control-Allow-Headers": "Content-Type", 
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "OPTIONS,POST,GET" 
}, 
        body: JSON.stringify(response)
    };
};

// Wrap the handler with Middy and use the sellerAuthMiddleware
export const handler = middy(baseHandler).use(sellerAuthMiddleware());



