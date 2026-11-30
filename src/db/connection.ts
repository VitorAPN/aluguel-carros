import { Pool } from 'pg';
require('dotenv').config();

const pool = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_DATABASE,
    password: process.env.DB_PASSWORD,
    port: Number(process.env.DB_PORT)
})

interface HelloRow {
    greeting: string;
}

export async function helloWorld(): Promise<void> {
    try {
        const result = await pool.query<HelloRow>(
            "SELECT 'Hello, World!' AS greeting"
        );
        console.log(result.rows[0]?.greeting);
    } finally {
        await pool.end();
    }
}