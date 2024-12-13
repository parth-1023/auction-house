import pg from "pg";

const { Pool } = pg;

const dbConfig = {
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: 5432,
    ssl: true,
};

const pool = new Pool(dbConfig);

export const freezeHandler = async (event) => {
    try {
        
        const itemId  = JSON.parse(event.body).item_id;

        if (!itemId) {
            return {
                statusCode: 400,
                headers: {
                    "Access-Control-Allow-Headers": "Content-Type",
                    "Access-Control-Allow-Origin": "*",
                    "Access-Control-Allow-Methods": "OPTIONS,POST,GET"
                },
                body: JSON.stringify({
                    msg: "Missing required parameter (itemId).",
                }),
            };
        }

        // Check if the item exists and its current status
        const itemResult = await pool.query(
            `SELECT status FROM auction_house.items WHERE item_id = $1`,
            [itemId]
        );

        if (itemResult.rows.length === 0) {
            return {
                statusCode: 404,
                headers: {
                    "Access-Control-Allow-Headers": "Content-Type",
                    "Access-Control-Allow-Origin": "*",
                    "Access-Control-Allow-Methods": "OPTIONS,POST,GET"
                },
                body: JSON.stringify({
                    msg: `Item with ID ${itemId} not found.`,
                }),
            };
        }

        const currentStatus = itemResult.rows[0].status;

        if (currentStatus === "frozen") {
            return {
                statusCode: 400,
                headers: {
                    "Access-Control-Allow-Headers": "Content-Type",
                    "Access-Control-Allow-Origin": "*",
                    "Access-Control-Allow-Methods": "OPTIONS,POST,GET"
                },
                body: JSON.stringify({
                    msg: `Item is already frozen.`,
                }),
            };
        }

        // Update the item's status to 'frozen'
        await pool.query(
            `UPDATE auction_house.items
             SET status = 'frozen'
             WHERE item_id = $1`,
            [itemId]
        );

        return {
            statusCode: 200,
            body: JSON.stringify({
                msg: `Item with ID ${itemId} has been frozen.`,
                success: true,
            }),
        };
    } catch (error) {
        console.error("Error freezing item:", error);
        return {
            statusCode: 500,
            headers: {
                    "Access-Control-Allow-Headers": "Content-Type",
                    "Access-Control-Allow-Origin": "*",
                    "Access-Control-Allow-Methods": "OPTIONS,POST,GET"
                },
            body: JSON.stringify({
                msg: "Internal server error.",
                error: error.message,
            }),
        };
    }
};

export const handler = freezeHandler;