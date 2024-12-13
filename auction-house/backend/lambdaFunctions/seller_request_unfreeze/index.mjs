import pg from 'pg';
import jwt from 'jsonwebtoken';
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
    let response = {};

    try {
        // const item_id = event.item_id;
        const item_id = JSON.parse(event.body).item_id
        console.log(item_id)
        if (!item_id) {
            return {
                statusCode: 400,
                headers: {
                    "Access-Control-Allow-Headers": "Content-Type",
                    "Access-Control-Allow-Origin": "*",
                    "Access-Control-Allow-Methods": "*"
                },
                body: JSON.stringify({
                    success: false,
                    message: 'Item ID is missing',
                }),
            };
        }




        // Use parameterized query to prevent SQL injection
        var updateResult = await pool.query(
            'UPDATE auction_house.items SET status = $2 WHERE item_id = $1;',
            [item_id, 'reqfrozen']
        );

        if (updateResult.statusCode == 400) {
            response = {
                statusCode: 400,
                headers: {
                    "Access-Control-Allow-Headers": "Content-Type",
                    "Access-Control-Allow-Origin": "*",
                    "Access-Control-Allow-Methods": "*"
                },
                body: JSON.stringify({
                    success: false,
                    message: 'Item not found',
                }),
            };
        }
        else {
            response = {
                statusCode: 200,
                headers: {
                    "Access-Control-Allow-Headers": "Content-Type",
                    "Access-Control-Allow-Origin": "*",
                    "Access-Control-Allow-Methods": "OPTIONS,POST,GET"
                },
                body: JSON.stringify({
                    success: true
                }),
            };
        }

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
                message: 'An error occurred while updating data to the table',
                error: error.message,
            }),
        };
    }

    return response;
};

// Wrap the handler with Middy and use the adminMiddleware
export const handler = middy(baseHandler).use(sellerAuthMiddleware());