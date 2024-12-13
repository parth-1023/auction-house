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

};

// Wrap the handler with Middy and use the adminMiddleware
export const handler = middy(baseHandler).use(buyerAuthMiddleware());