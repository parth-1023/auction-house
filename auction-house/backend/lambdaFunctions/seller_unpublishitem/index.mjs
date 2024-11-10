import pg from 'pg';
import jwt from 'jsonwebtoken';
import middy from '@middy/core';
import sellerAuthMiddleware from './sellerMiddleware.mjs';
import fetchAndCategorizeItems from './get_items.mjs';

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
     try{
         const item_id = JSON.parse(event.body).item_id;
         
         
         if (!item_id) {
            return {
                statusCode: 400,
                headers: {
                    "Access-Control-Allow-Headers": "Content-Type",
                    "Access-Control-Allow-Origin": "*",
                    "Access-Control-Allow-Methods": "OPTIONS,POST,GET"
                },
                body: JSON.stringify({
                    success: false,
                    message: 'Item ID is missing',
                }),
            };
        }
         
        const checkResult = await pool.query(
            'SELECT * FROM auction_house.items WHERE item_id = $1;',
            [item_id]
        );
        console.log (checkResult)

        if (checkResult.rowCount === 0) {
            return {
                statusCode: 400,
                headers: {
                    "Access-Control-Allow-Headers": "Content-Type",
                    "Access-Control-Allow-Origin": "*",
                    "Access-Control-Allow-Methods": "OPTIONS,POST,GET"
                },
                body: JSON.stringify({
                    success: false,
                    message: 'Item not found',
                }),
            };
        }
 
        const itemCheckResult = await pool.query(
            "SELECT COUNT(*) FROM auction_house.bids WHERE item_id = $1",
            [item_id]
        );

        const activeBidsCount = parseInt(itemCheckResult.rows[0].count, 10);
        console.log("HIIIIIIIIIII")
        console.log(activeBidsCount)
        // If active items exist, prevent deletion
        if (activeBidsCount > 0) {
            return {
                statusCode: 400,
                headers: {
                    "Access-Control-Allow-Headers": "Content-Type",
                    "Access-Control-Allow-Origin": "*",
                    "Access-Control-Allow-Methods": "OPTIONS,POST,GET"
                },
                body: JSON.stringify({
                    msg: 'Cannot unpublish item. Active bids are present.'
                }),
            };
        }
        
        
        await pool.query(
            'UPDATE auction_house.items SET status = $1 WHERE item_id = $2;',
            ['inactive', item_id]
        );
        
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
        console.log(sellerId)
        
        // Fetch updated items list
        const items = await fetchAndCategorizeItems(pool, sellerId);
        
        response = {
            statusCode: 200,
            headers: { 
            "Access-Control-Allow-Headers": "Content-Type,Authorization", 
            "Access-Control-Allow-Origin": "*",
            "Access-Control-Allow-Methods": "OPTIONS,POST,GET" 
            },
            body: JSON.stringify({
                msg: 'Successfully unpublished item',
                success: true,
                items,
            }),
            };


     } catch (error) {
         console.error("Error deleting items:", error);
        return {
            statusCode: 500,
            body: JSON.stringify({
                msg: 'Internal server error',
                error: error.message
            }),
        };
     }
    
    
    
    return response
    
};

// Wrap the handler with Middy and use the adminMiddleware
export const handler = middy(baseHandler).use(sellerAuthMiddleware());