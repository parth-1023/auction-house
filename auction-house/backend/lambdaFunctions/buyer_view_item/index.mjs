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

    const itemId = parseInt(event.queryStringParameters.item_id);
    console.log(itemId)
    let item_data, bid_data = {}
    let highest_bid = 0;
    let available_funds = 0
    let seller_name = ''
    let bids_data = []

    try {
        // Verify that the item exists before deleting
        const itemResult = await pool.query(
            "SELECT * FROM auction_house.items WHERE item_id = $1",
            [itemId]
        );
        console.log(itemResult)
        console.log(typeof (itemResult.rows))
        console.log(itemResult.rows)
        itemResult.rows.forEach((row) => {
            item_data = {
                id: row.item_id,
                name: row.name,
                image_url: row.image_url,
                description: row.description,
                initial_price: row.initial_price,
                highest_bid: row.highest_bid,
                expiration_date: row.expiration_date,
                published_date: row.published_date,
                seller_id: row.seller_id,
                is_buy_now: row.is_buy_now
            };
        });
        console.log(typeof (item_data))
        console.log(item_data.id)
        if (itemResult.rowCount == 0) {
            return {
                statusCode: 404,
                headers: {
                    "Access-Control-Allow-Headers": "Content-Type,Authorization",
                    "Access-Control-Allow-Origin": "*",
                    "Access-Control-Allow-Methods": "OPTIONS,POST,GET"
                },
                body: JSON.stringify({
                    msg: 'item not found'
                }),
            };
        }

        const sellerResult = await pool.query(
            "SELECT name FROM auction_house.sellers WHERE seller_id = $1",
            [item_data.seller_id]
        );

        if (sellerResult.rowCount == 0) {
            return {
                statusCode: 404,
                headers: {
                    "Access-Control-Allow-Headers": "Content-Type,Authorization",
                    "Access-Control-Allow-Origin": "*",
                    "Access-Control-Allow-Methods": "OPTIONS,POST,GET"
                },
                body: JSON.stringify({
                    msg: 'seller not found'
                }),
            };
        }

        seller_name = sellerResult.rows[0].name

        const bidsResult = await pool.query(
            "SELECT buyer_id, amount, datetime FROM auction_house.bids WHERE item_id = $1 ORDER BY datetime DESC",
            [item_data.id]
        );

        bidsResult.rows.forEach((row) => {
            if (row.amount > highest_bid) {
                highest_bid = row.amount
            }
            bid_data = {
                buyer_id: row.buyer_id,
                date: row.datetime,
                amount: row.amount,
            };
            bids_data.push(bid_data)
        });


        const email = event.userEmail
        const balanceresult = await pool.query(
            "SELECT funds FROM auction_house.buyers WHERE email = $1",
            [email]
        );

        available_funds = balanceresult.rows[0].funds
        console.log(available_funds)


    } catch (error) {
        console.log("In error")
    }

    return {
        statusCode: 200,
        headers: {
            "Access-Control-Allow-Headers": "Content-Type,Authorization",
            "Access-Control-Allow-Origin": "*",
            "Access-Control-Allow-Methods": "OPTIONS,POST,GET"
        },
        body: JSON.stringify({
            success: true,
            available_funds,
            highest_bid,
            item_data,
            bids_data,
            seller_name
        }),
    };

}
export const handler = middy(baseHandler).use(buyerAuthMiddleware());