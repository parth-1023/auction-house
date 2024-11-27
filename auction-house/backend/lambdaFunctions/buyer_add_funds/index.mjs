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

    const amount = JSON.parse(event.body).amount;
    const email = event.userEmail;

    try {
        const currBalanceResult = await pool.query(`
                    SELECT 
                        FUNDS
                    FROM
                        AUCTION_HOUSE.BUYERS
                    WHERE EMAIL = $1 
                `, [email]
        )

        if (currBalanceResult.rows.length === 0) {
            return {
                statusCode: 400,
                headers: {
                    "Access-Control-Allow-Headers": "Content-Type,Authorization",
                    "Access-Control-Allow-Origin": "*",
                    "Access-Control-Allow-Methods": "OPTIONS,POST,GET"
                },
                body: JSON.stringify({
                    msg: 'This buyer doesnt exist'
                }),
            };
        }
        else {
            const currBalance = currBalanceResult.rows[0].funds;
            const updatedBalance = currBalance + amount;
            await pool.query(`
                    UPDATE AUCTION_HOUSE.BUYERS
                    SET FUNDS = $1
                    WHERE EMAIL = $2
                `, [updatedBalance, email]);

            return {
                statusCode: 200,
                headers: {
                    "Access-Control-Allow-Headers": "Content-Type,Authorization",
                    "Access-Control-Allow-Origin": "*",
                    "Access-Control-Allow-Methods": "OPTIONS,POST,GET"
                },
                body: JSON.stringify({
                    msg: 'Funds added successfully',
                    funds: updatedBalance
                }),
            };
        }
    }

    catch (error) {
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

};

// Wrap the handler with Middy and use the adminMiddleware
export const handler = middy(baseHandler).use(buyerAuthMiddleware());