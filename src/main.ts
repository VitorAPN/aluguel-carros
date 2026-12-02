import { runMigrations } from "./db/connection";
import promptSync = require('prompt-sync');
const prompt = promptSync({ sigint: true });
import UserMenu from "./menus/UserMenu";



(async function main(): Promise<void> {
    await runMigrations();
    await mainMenu();
})();

async function mainMenu() {
    const userMenu = new UserMenu(prompt);
    await userMenu.executar();
}
