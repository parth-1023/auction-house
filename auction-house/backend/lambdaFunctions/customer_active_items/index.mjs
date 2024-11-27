import pg from 'pg';
import jwt from 'jsonwebtoken';
import middy from '@middy/core';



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

export const handler = async (event) => {
    try {

        var result = await pool.query(
            `SELECT item_id, name, image_url, description, initial_price as price, published_date, expiration_date FROM auction_house.items WHERE status = $1 
            AND expiration_date > NOW() ORDER BY expiration_date ASC`, ['active']
        )

        return {
            statusCode: 200,
            headers: {
                "Access-Control-Allow-Headers": "*",
                "Access-Control-Allow-Origin": "*",
                "Access-Control-Allow-Methods": "*"
            },
            body: JSON.stringify({
                active_items: result.rows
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
// export const handler = middy(baseHandler).use(buyerAuthMiddleware());