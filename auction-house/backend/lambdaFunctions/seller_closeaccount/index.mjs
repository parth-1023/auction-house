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
    
    const email = event.userEmail
     try{
         
         const sellerResult = await pool.query(
            "SELECT seller_id FROM auction_house.sellers WHERE email = $1",
            [email]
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

        // Check if seller_id is a valid number
        if (isNaN(sellerId)) {
            return {
                statusCode: 400,
                headers: { 
                "Access-Control-Allow-Headers": "Content-Type,Authorization", 
                "Access-Control-Allow-Origin": "*",
                "Access-Control-Allow-Methods": "OPTIONS,POST,GET" 
                },
                body: JSON.stringify({
                    msg: 'Invalid seller_id'
                }),
            };
        }
        
        // Check if the seller has any active items
        const activeItemsResult = await pool.query(
            "SELECT COUNT(*) FROM auction_house.items WHERE seller_id = $1 AND status = 'active'",
            [sellerId]
        );
        
        const activeItemCount = parseInt(activeItemsResult.rows[0].count, 10);
         
        // If active items exist, prevent deletion
        if (activeItemCount > 0) {
            return {
                statusCode: 400,
                headers: { 
                "Access-Control-Allow-Headers": "Content-Type,Authorization", 
                "Access-Control-Allow-Origin": "*",
                "Access-Control-Allow-Methods": "OPTIONS,POST,GET" 
                },
                body: JSON.stringify({
                    msg: 'Cannot delete seller. Active items are present.'
                }),
            };
        }
        
        await pool.query(
            "UPDATE auction_house.sellers SET account_status = 'inactive' WHERE seller_id = $1",
            [sellerId]
        );
         
     } catch (error) {
         console.error("Error deleting seller:", error);
        return {
            statusCode: 500,
            headers: { 
                "Access-Control-Allow-Headers": "Content-Type,Authorization", 
                "Access-Control-Allow-Origin": "*",
                "Access-Control-Allow-Methods": "OPTIONS,POST,GET" 
                },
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
export const handler = middy(baseHandler).use(sellerAuthMiddleware());