/*
- Lambda function for handling buyer and seller signup.
- This function connects to a PostgreSQL database to insert new user records and checks for existing email addresses to prevent duplicates.
*/

import pg from 'pg'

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
    console.log("XDDDD")
    console.log(event)

    const user_name =  JSON.parse(event.body).user_name
    const email = JSON.parse(event.body).email
    const password = JSON.parse(event.body).password
    const user_type = JSON.parse(event.body).user_type.toLowerCase()
    
    console.log(event)
    let table_name
    let id_col

    if (user_type == "buyer") {
        table_name = "buyers"
        id_col = "buyer_id"
    }
    else if (user_type == "seller") {
        table_name = "sellers"
        id_col = "seller_id"
    }
    else {
        return {
            statusCode: 400,
            headers: {
                "Access-Control-Allow-Headers": "Content-Type",
                "Access-Control-Allow-Origin": "*",
                "Access-Control-Allow-Methods": "OPTIONS,POST,GET"
            },
            body: JSON.stringify(
                {
                    "success": false,
                    "msg": "user type not of correct type, It should be either buyer or seller"
                }
            )
        }
    }

    // check if the email already exists
    const result = await pool.query(
        `SELECT email FROM auction_house.${table_name} WHERE email = $1`, [email]
    )

    if (result.rows.length > 0) {
        return {
            statusCode: 400,
            headers: {
                "Access-Control-Allow-Headers": "Content-Type",
                "Access-Control-Allow-Origin": "*",
                "Access-Control-Allow-Methods": "OPTIONS,POST,GET"
            },
            body: JSON.stringify(
                {
                    "email_taken": true,
                    "success": false,
                    "msg": "email already exists"
                }
            )
        }
    }
    else {
        const result = await pool.query(
            `INSERT INTO auction_house.${table_name} (name, email, password, account_status, funds)
              VALUES(
                  $1,
                  $2,
                  $3,
                  'active',
                  0
              )`, [user_name, email, password]
        )
        console.log("SDADADdsASDAS")
    }

    const user_id = await pool.query(
        `SELECT $1 FROM auction_house.${table_name} WHERE email = $2`, [id_col, email]
    )

    const response = {
        statusCode: 200,
        headers: {
            "Access-Control-Allow-Headers" : "Content-Type",
            "Access-Control-Allow-Origin": "*",
            "Access-Control-Allow-Methods": "OPTIONS,POST,GET"
        },
        body: JSON.stringify({
            "email_taken": false,
            "success": true,
            "msg": `Successfully created ${user_type}`,
            [id_col]: user_id.rows[0][id_col]
        })
    };
    console.log("392183901803810")

    return response;
};