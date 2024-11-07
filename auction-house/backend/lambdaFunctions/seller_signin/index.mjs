import pg from 'pg';
import jwt from 'jsonwebtoken';
import fetchAndCategorizeItems from './get_items.mjs';
const { Pool } = pg;

const dbConfig = {
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: 5432,
    ssl:true
};
const pool = new Pool(dbConfig);


export const handler = async (event, context) => {
    const email = JSON.parse(event.body).email
    const password = JSON.parse(event.body).password
    // const email = event.email
    // const password = event.password
    try {
        const result = await pool.query(
            'SELECT email, password FROM auction_house.sellers WHERE email = $1 AND account_status = $2;',
            [email,'active']
        );
        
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

        const token = jwt.sign({ email: user.email }, process.env.SECRET_KEY);
        const items = await fetchAndCategorizeItems(pool);
        console.log(items)
        return {
            statusCode: 200,
            headers: {
                "Access-Control-Allow-Headers": "Content-Type",
                "Access-Control-Allow-Origin": "*",
                "Access-Control-Allow-Methods": "OPTIONS,POST,GET"
            },
            body: JSON.stringify({
                msg: 'Login successful',
                token: "Bearer " + token,
                items: items
            }),
        };
    } catch (error) {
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
