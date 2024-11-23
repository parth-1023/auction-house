import pg from 'pg';
import middy from '@middy/core';
import buyerAuthMiddleware from './buyerMiddleware.mjs';

const { Pool } = pg;

const dbConfig = {
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: 5432,
    ssl: true,
};

const pool = new Pool(dbConfig);

export const baseHandler = async (event) => {
    const email = event.userEmail
    let buyerId = await pool.query(
        "SELECT buyer_id FROM auction_house.buyers WHERE email = $1", [email]
    );
    buyerId = buyerId.rows[0].buyer_id;

    // what do I want?
    // 1) total funds (done)
    // 2) active bids with item info (done)
    // 3) past purchases with item info (done)
    // 4) buyer name and email (done)
    let buyerInfo;
    let pastPurchases;
    let activeBidsWithItems;
    try {
        buyerInfo = await pool.query(
            `
                SELECT
                    NAME
                    ,EMAIL
                    ,FUNDS
                FROM
                    AUCTION_HOUSE.BUYERS
                WHERE BUYER_ID = $1
            `, [buyerId]
        );

        buyerInfo = buyerInfo.rows[0];

    } catch (error) {
        console.error('Error fetching buyer info:', error);
        return {
            statusCode: 500,
            body: JSON.stringify({ message: error.message }),
        };
    }

    // past purchases with item info
    try {
        pastPurchases = await pool.query(
            `
                SELECT
                    NAME
                    ,HIGHEST_BID
                    ,IMAGE_URL
                FROM
                    AUCTION_HOUSE.ITEMS
                WHERE WINNER = $1 and STATUS = 'complete'
            `, [buyerId]
        );
        pastPurchases = pastPurchases.rows;
    }
    catch (error) {
        console.error('Error fetching buyer info:', error);
        return {
            statusCode: 500,
            body: JSON.stringify({ message: error.message }),
        };
    }

    // active bids with item info 
    try {
        activeBidsWithItems = await pool.query(
            `
            WITH itemInfo AS (
                SELECT item_id, max(amount) AS max_bid
                FROM auction_house.bids
                GROUP BY buyer_id, item_id
                HAVING buyer_id = $1
            )

            SELECT
                B.*,
                A.max_bid
            FROM
                itemInfo as A
                INNER JOIN
                auction_house.items as B
            ON A.item_id = B.item_id
            `, [buyerId]
        );
        activeBidsWithItems = activeBidsWithItems.rows;
    }
    catch (error) {
        console.error('Error fetching buyer info:', error);
        return {
            statusCode: 500,
            body: JSON.stringify({ message: error.message }),
        };
    }

    return {
        statusCode: 200,
        headers: {
            "Access-Control-Allow-Headers": "Content-Type",
            "Access-Control-Allow-Origin": "*",
            "Access-Control-Allow-Methods": "OPTIONS,POST,GET"
        },
        body: JSON.stringify({
            success: true,
            message: 'Buyer profile page info',
            data: {
                buyer_info: buyerInfo,
                past_purchases: pastPurchases,
                active_bids_with_items: activeBidsWithItems
            }
        }),
    };
};

// Wrap the handler with Middy and use the buyerAuthMiddleware
export const handler = middy(baseHandler).use(buyerAuthMiddleware());