import pg from 'pg';
import jwt from 'jsonwebtoken';
import middy from '@middy/core';
import buyerAuthMiddleware from './buyerMiddleware.mjs';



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
    try {

        var result = await pool.query(
            `SELECT item_id, name, image_url, description, 
                    GREATEST(highest_bid, initial_price) as max_price, 
                    published_date, expiration_date, is_buy_now 
             FROM auction_house.items 
             WHERE status = $1 
               AND (expiration_date > NOW() OR expiration_date IS NULL) 
             ORDER BY expiration_date ASC`,
            ['active']
        );

        var result1 = await pool.query(
            `SELECT item_id, name, image_url, description, 
                    GREATEST(highest_bid, initial_price) as max_price, 
                    published_date, expiration_date, is_buy_now 
             FROM auction_house.items 
             WHERE status = $1 
               AND ((expiration_date BETWEEN NOW() - INTERVAL '24 hours' AND NOW()) OR expiration_date IS NULL)
             ORDER BY expiration_date DESC`,
            ['complete']
        );

        return {
            statusCode: 200,
            headers: {
                "Access-Control-Allow-Headers": "Content-Type",
                "Access-Control-Allow-Origin": "*",
                "Access-Control-Allow-Methods": "*"
            },
            body: JSON.stringify({
                active_items: result.rows,
                recently_sold_items: result1.rows
            }),
        };

    } catch (error) {
        console.error("Error retrieving buyer Items:", error);
        return {
            statusCode: 500,
            body: JSON.stringify({
                msg: 'Could not retrieve buyer items',
                error: error.message
            }),
        };
    }

};

// Wrap the handler with Middy and use the adminMiddleware
export const handler = middy(baseHandler).use(buyerAuthMiddleware());