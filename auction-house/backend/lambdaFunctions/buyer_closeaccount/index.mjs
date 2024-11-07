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
    
    const email = event.userEmail
     try{
         
         const buyerResult = await pool.query(
            "SELECT buyer_id FROM auction_house.buyers WHERE email = $1",
            [email]
        );
         
         if (buyerResult.rows.length === 0) {
            return {
                statusCode: 404,
                body: JSON.stringify({
                    msg: 'buyer not found'
                }),
            };
        }
        
        const buyerId = parseInt(buyerResult.rows[0].buyer_id, 10);

        // Check if _id is a valid number
        if (isNaN(buyerId)) {
            return {
                statusCode: 400,
                body: JSON.stringify({
                    msg: 'Invalid buyerId'
                }),
            };
        }
        
        // Check if the seller has any active items
        const activeBidsResult = await pool.query(
            "SELECT COUNT(*) FROM auction_house.bids WHERE buyer_id = $1",
            [buyerId]
        );
        
        const activeBidsCount = parseInt(activeBidsResult.rows[0].count, 10);
         
        // If active items exist, prevent deletion
        if (activeBidsCount > 0) {
            return {
                statusCode: 400,
                body: JSON.stringify({
                    msg: 'Cannot delete buyer. Active bids are present.'
                }),
            };
        }
        
        await pool.query(
            "UPDATE auction_house.buyers SET account_status = 'inactive' WHERE buyer_id = $1",
            [buyerId]
        );
         
     } catch (error) {
         console.error("Error deleting buyer:", error);
        return {
            statusCode: 500,
            body: JSON.stringify({
                msg: 'Internal server error',
                error: error.message
            }),
        };
     }
    
    
    
    return {
    statusCode: 200,
    headers: { 
    "Access-Control-Allow-Headers": "Content-Type,Authorization", 
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "OPTIONS,POST,GET" 
    },
    body: JSON.stringify({
        msg: 'Successfully deleted',
        success: true
    }),
    };
    
};

// Wrap the handler with Middy and use the adminMiddleware
export const handler = middy(baseHandler).use(buyerAuthMiddleware());