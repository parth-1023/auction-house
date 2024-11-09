import pg from 'pg'
import jwt from 'jsonwebtoken'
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

// create database connection pool
const pool = new Pool(dbConfig)

export const handler = async (event, context) => {

    const email = JSON.parse(event.body).email
    const password = JSON.parse(event.body).password
    const secret_key = process.env.SECRET_KEY

    try{
        var result = await pool.query(
            `SELECT email,password,buyer_id FROM auction_house.buyers WHERE email = $1 and account_status = $2 `, [email,'active']
        )
    
        if (result.rows.length === 0) {
            return {
                statusCode: 400,
                 headers: {
                "Access-Control-Allow-Headers": "Content-Type",
                "Access-Control-Allow-Origin": "*",
                "Access-Control-Allow-Methods": "OPTIONS,POST,GET"
            },
                body: JSON.stringify({
                    msg: 'User Not Found'
                }),
            };
        }
        
        const user = result.rows[0];
        const passwordMatch = password === user.password;
        
        console.log(user)
        console.log(passwordMatch)
        
        if (!passwordMatch) {
            return {
                statusCode: 400,
                headers: {
                    "Access-Control-Allow-Headers": "Content-Type",
                    "Access-Control-Allow-Origin": "*",
                    "Access-Control-Allow-Methods": "OPTIONS,POST,GET"
                },
                body: JSON.stringify({
                    msg: 'Invalid email or password'
                }),
            };
        }
        
        const token = jwt.sign({
        email
        }, secret_key);
        
        const buyer_id = result.rows[0].buyer_id
        console.log(buyer_id)
        
        console.log(buyer_id)
        //Retrieving active items from database which are ordered in ascending wrt expiration date
        var result1 = await pool.query(
            `SELECT name, image_url, description, GREATEST(highest_bid, initial_price) as max_price FROM auction_house.items WHERE status = $1 ORDER BY expiration_date ASC`,['active']
        )
        
        
        return {
            statusCode: 200,
            headers: { 
            "Access-Control-Allow-Headers": "Content-Type", 
            "Access-Control-Allow-Origin": "*",
            "Access-Control-Allow-Methods": "OPTIONS,POST,GET" 
            },
            body: JSON.stringify({
                msg: 'Login successful',
                token: token,
                buyer_id: buyer_id,
                top_items: result1.rows
            }),
        };
    }
    catch (error) {
        return {
            statusCode: 400,
            headers: {
                "Access-Control-Allow-Headers": "Content-Type",
                "Access-Control-Allow-Origin": "*",
                "Access-Control-Allow-Methods": "OPTIONS,POST,GET"
            },
            body: JSON.stringify({
                msg: 'Error retrieving data',
                error: error.message,
            }),
        };
    }
    
 };