import pg from "pg";
import middy from "@middy/core";
import buyerAuthMiddleware from "./buyerMiddleware.mjs";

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

export const baseHandler = async (event) => {
    const { itemId, amount } = JSON.parse(event.body);
    const buyerEmail = event.userEmail;

    if (!itemId || !amount) {
        return {
            statusCode: 400,
            body: JSON.stringify({
                msg: "Missing required parameters (itemId, amount)",
            }),
        };
    }

    if (isNaN(amount) || amount <= 0) {
        return {
            statusCode: 400,
            body: JSON.stringify({
                msg: "Invalid bid amount",
            }),
        };
    }

    try {
        // Fetch buyer details
        const buyerResult = await pool.query(
            `SELECT buyer_id, funds 
             FROM auction_house.buyers 
             WHERE email = $1`,
            [buyerEmail]
        );

        if (buyerResult.rows.length === 0) {
            return {
                statusCode: 404,
                body: JSON.stringify({
                    msg: "Buyer not found",
                }),
            };
        }

        const { buyer_id: buyerId, funds: buyerFunds } = buyerResult.rows[0];

        // Fetch the buyer's highest bid for the item
        const lastBidResult = await pool.query(
            `SELECT MAX(amount) AS lastBid
             FROM auction_house.bids 
             WHERE buyer_id = $1 AND item_id = $2`,
            [buyerId, itemId]
        );

        const lastBid = parseFloat(lastBidResult.rows[0].lastBid) || 0;

        // Calculate the required funds deduction
        let requiredDeduction;
        if (lastBid === 0) {
            // First bid on this item
            requiredDeduction = amount;
        } else {
            // Additional bid on the item
            requiredDeduction = amount - lastBid;
            if (requiredDeduction <= 0) {
                return {
                    statusCode: 400,
                    body: JSON.stringify({
                        msg: "New bid must be higher than your last bid",
                    }),
                };
            }
        }

        // Check if the buyer has sufficient funds
        if (buyerFunds < requiredDeduction) {
            return {
                statusCode: 400,
                body: JSON.stringify({
                    msg: "Insufficient funds to place the bid",
                }),
            };
        }

        // Deduct funds from the buyer
        const updatedFunds = buyerFunds - requiredDeduction;

        await pool.query(
            `UPDATE auction_house.buyers 
             SET funds = $1 
             WHERE buyer_id = $2`,
            [updatedFunds, buyerId]
        );

        // Generate bidTime dynamically
        const bidTime = new Date().toISOString();

        // Insert the new bid into the database
        await pool.query(
            `INSERT INTO auction_house.bids (amount, datetime, buyer_id, item_id)
             VALUES ($1, $2, $3, $4)`,
            [amount, bidTime, buyerId, itemId]
        );

        return {
            statusCode: 201,
            headers: {
                "Access-Control-Allow-Headers": "Content-Type,Authorization",
                "Access-Control-Allow-Origin": "*",
                "Access-Control-Allow-Methods": "OPTIONS,POST,GET",
            },
            body: JSON.stringify({
                msg: "Bid placed successfully",
                success: true,
                remainingFunds: updatedFunds, // Return updated funds
            }),
        };
    } catch (error) {
        console.error("Error placing bid:", error);
        return {
            statusCode: 500,
            body: JSON.stringify({
                msg: "Internal server error",
                error: error.message,
            }),
        };
    }
};

// Wrap the handler with Middy and use the buyerAuthMiddleware
export const handler = middy(baseHandler).use(buyerAuthMiddleware());