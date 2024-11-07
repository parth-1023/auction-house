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
        
        // const result = await pool.query(
        //     'SELECT item_id, name, image_url, description, status FROM auction_house.items;');
        
        // const items = {
        //     active_items: [],
        //     inactive_items: [],
        // }
        // result.rows.forEach((row) => {
        //     const item = {
        //         id: row.item_id,       
        //         name: row.name,
        //         image_url: row.image_url,
        //         description: row.description
        //     };
        //     switch (row.status) {
        //         case 'active':
        //             items.active_items.push(item);
        //             break;
        //         case 'inactive':
        //     }
        // });
        
        const items = await fetchAndCategorizeItems(pool);
        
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