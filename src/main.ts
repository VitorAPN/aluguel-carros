import { pool } from "./db/connection";
import runMigrations from "./db/runMigrations";
import promptSync = require('prompt-sync');
const prompt = promptSync({ sigint: true });
import MainMenu from "./menus/MainMenu";

(async function main(): Promise<void> {
    const client = await pool.connect();
    try {
        await runMigrations(client);
        const mainMenu = new MainMenu(prompt, client);
        await mainMenu.executar();
    } catch (error) {
        console.error(error);
    } finally {
        await client.end()
    }
})();

