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
    let response = {}
    try {
        const sellerResult = await pool.query(
            "SELECT seller_id FROM auction_house.sellers WHERE email = $1",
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
                    msg: 'Seller not found'
                }),
            };
        }

        const sellerId = parseInt(sellerResult.rows[0].seller_id, 10);

        const result = await pool.query(
            `
            SELECT 
                item_id,
                name,
                image_url,
                description,
                status,
                initial_price,
                highest_bid,
                expiration_date,
                is_buy_now
            FROM 
                auction_house.items 
            WHERE seller_id=$1
        `
            , [sellerId]);

        const items = {
            active_items: [],
            inactive_items: [],
            completed_items: [],
            failed_items: [],
            frozen_items: [],
            archive_items: [],
        };

        result.rows.forEach((row) => {
            const item = {
                id: row.item_id,
                name: row.name,
                image_url: row.image_url,
                description: row.description,
                initial_price: row.initial_price,
                highest_bid: row.highest_bid,
                expiration_date: row.expiration_date,
                is_buy_now: row.is_buy_now,
                status: row.status
            };
            switch (row.status) {
                case 'active':
                    items.active_items.push(item);
                    break;
                case 'inactive':
                    items.inactive_items.push(item);
                    break;
                case 'complete':
                    items.completed_items.push(item);
                    break;
                case 'failed':
                    items.failed_items.push(item);
                    break;
                case 'frozen':
                    items.frozen_items.push(item);
                    break;
                case 'reqfrozen':
                    items.frozen_items.push(item);
                    break;
                case 'archive':
                    items.archive_items.push(item);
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

// Wrap the handler with Middy and use the adminMiddleware
export const handler = middy(baseHandler).use(sellerAuthMiddleware());
