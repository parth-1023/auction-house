import middy from '@middy/core';
import pg from 'pg'

import sellerAuthMiddleware from './sellerMiddleware.mjs';

const { Pool } = pg

// Database configuration using environment variables
const dbConfig = {
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: 5432,
    ssl: true
};

const pool = new Pool(dbConfig)

const baseHandler = async (event) => {

    const item_name = JSON.parse(event.body).item_name
    const description = JSON.parse(event.body).description
    const image_url = JSON.parse(event.body).image_url
    const initial_price = JSON.parse(event.body).initial_price
    const expiration_date = JSON.parse(event.body).expiration_date
    const is_buy_now = JSON.parse(event.body).buy_now

    let highest_bid;

    if (!is_buy_now) {
        highest_bid = 0;
    }

    const email = event.userEmail

    let seller_id = await pool.query(
        "SELECT seller_id FROM auction_house.sellers WHERE email = $1", [email]
    )
    seller_id = seller_id.rows[0].seller_id
    console.log("ggs")
    console.log(seller_id);

    const current_date = new Date().toISOString()

    console.log(item_name, description, image_url, initial_price, expiration_date, seller_id, email, current_date)

    try {

        const result = await pool.query(
            `INSERT INTO auction_house.items 
                (
                    name, 
                    description, 
                    initial_price, 
                    image_url, 
                    published_date, 
                    highest_bid, 
                    status, 
                    winner, 
                    expiration_date, 
                    seller_id,
                    is_buy_now
                ) 
            VALUES 
                (
                    $1, $2, $3, $4, $5, $9, 'inactive', NULL, $6, $7, $8
                )`,
            [item_name, description, initial_price, image_url, current_date, expiration_date, seller_id, is_buy_now, highest_bid]

        )
    } catch (error) {
        return {
            statusCode: 500,
            body: JSON.stringify(
                {
                    "success": false,
                    "msg": error
                }
            )
        }
    }

    const inactive_items = await pool.query(
        `SELECT item_id, name, image_url, description FROM auction_house.items WHERE status = 'inactive' and seller_id = ${seller_id}`,
    )

    return {
        statusCode: 200,
        headers: {
            "Access-Control-Allow-Headers": "Content-Type",
            "Access-Control-Allow-Origin": "*",
            "Access-Control-Allow-Methods": "OPTIONS,POST,GET"
        },
        body: JSON.stringify(
            {
                "success": true,
                "msg": "Item added successfully",
                "inactive_items": inactive_items.rows
            }
        )
    }
};

// Wrap the handler with Middy and use the adminMiddleware
export const handler = middy(baseHandler).use(sellerAuthMiddleware());