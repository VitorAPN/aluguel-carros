import { runner } from 'node-pg-migrate';
import { PoolClient } from "pg";

export default async function runMigrations(client: PoolClient): Promise<void> {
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
        throw new Error('Erro ao rodar migrations')
    }
}