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
        const result = await pool.query(
            'SELECT item_id, name, image_url, description, status FROM auction_house.items;');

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
                description: row.description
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

// Wrap the handler with Middy and use the adminMiddleware
export const handler = middy(baseHandler).use(sellerAuthMiddleware());
