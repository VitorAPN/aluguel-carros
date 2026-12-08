import { pool } from "./db/connection";
import runMigrations from "./db/runMigrations";
import promptSync = require('prompt-sync');
const prompt = promptSync({ sigint: true });
import UserMenu from "./menus/UserMenu";
import { PoolClient } from "pg";
import VehicleMenu from "./menus/VehicleMenu";

(async function main(): Promise<void> {
    const client = await pool.connect();
    try {
        await runMigrations(client);
        await mainMenu(client);
    } catch (error) {
        console.error(error);
    } finally {
        await client.end()
    }
})();

async function mainMenu(client: PoolClient) {
    const userMenu = new UserMenu(prompt, client);
    const vehicleMenu = new VehicleMenu(prompt, client);
    await userMenu.executar();
}
