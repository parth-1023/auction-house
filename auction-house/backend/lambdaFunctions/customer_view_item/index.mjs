import pg from 'pg';
const { Pool } = pg;

// Database configuration using environment variables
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
    const itemId = parseInt(event.queryStringParameters.item_id);
    console.log(itemId)
    let item_data = {}
    let seller_name = ''
    try {
        const itemResult = await pool.query(
            "SELECT * FROM auction_house.items WHERE item_id = $1",
            [itemId]
        );
        console.log(itemResult)
        console.log(typeof (itemResult.rows))
        console.log(itemResult.rows)
        itemResult.rows.forEach((row) => {
            item_data = {
                id: row.item_id,
                name: row.name,
                image_url: row.image_url,
                description: row.description,
                initial_price: row.initial_price,
                expiration_date: row.expiration_date,
                published_date: row.published_date,
                seller_id: row.seller_id,
                is_buy_now: row.is_buy_now
            };
        });
        console.log(typeof (item_data))
        console.log(item_data.id)
        if (itemResult.rowCount == 0) {
            return {
                statusCode: 404,
                headers: {
                    "Access-Control-Allow-Headers": "Content-Type,Authorization",
                    "Access-Control-Allow-Origin": "*",
                    "Access-Control-Allow-Methods": "OPTIONS,POST,GET"
                },
                body: JSON.stringify({
                    msg: 'item not found'
                }),
            };
        }

        const sellerResult = await pool.query(
            "SELECT name FROM auction_house.sellers WHERE seller_id = $1",
            [item_data.seller_id]
        );

        if (sellerResult.rowCount == 0) {
            return {
                statusCode: 404,
                headers: {
                    "Access-Control-Allow-Headers": "Content-Type,Authorization",
                    "Access-Control-Allow-Origin": "*",
                    "Access-Control-Allow-Methods": "OPTIONS,POST,GET"
                },
                body: JSON.stringify({
                    msg: 'seller not found'
                }),
            };
        }

        seller_name = sellerResult.rows[0].name


    } catch (error) {
        console.log(error)
    }

    return {
        statusCode: 200,
        headers: {
            "Access-Control-Allow-Headers": "Content-Type,Authorization",
            "Access-Control-Allow-Origin": "*",
            "Access-Control-Allow-Methods": "OPTIONS,POST,GET"
        },
        body: JSON.stringify({
            success: true,
            item_data,
            seller_name
        }),
    };
};


