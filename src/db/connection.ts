import { Pool } from 'pg';
require('dotenv').config();
import { runner } from 'node-pg-migrate';

const pool = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_DATABASE,
    password: process.env.DB_PASSWORD,
    port: Number(process.env.DB_PORT)
});


async function runMigrations(): Promise<void> {
    const client = await pool.connect();
    try {
        await runner({
            dbClient: client,
            dir: 'migrations',
            direction: 'up',
            migrationsTable: 'pgmigrations'
        })
        console.log('Migrations executadas com sucesso!');
    } catch (error) {
        console.error('Erro ao rodar migrations: ', error);
    } finally {
        await client.end();
    }
}

export { runMigrations };
