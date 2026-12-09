import { Prompt } from "prompt-sync";
import { PoolClient } from "pg";
import VehicleMenu from "./VehicleMenu";
import UserMenu from "./UserMenu";
import Menu from "./Menu";

export default class MainMenu extends Menu {
    private userMenu: UserMenu;
    private vehicleMenu: VehicleMenu;


    constructor(prompt: Prompt, client: PoolClient) {
        const itens = {
            "1": { label: "Menu de usuários", action: () => this.userMenu.executar() },
            "2": { label: "Menu de veículos", action: () => this.vehicleMenu.executar() }
        }
        super(prompt, itens, "Menu Principal", true);
        this.userMenu = new UserMenu(prompt, client);
        this.vehicleMenu = new VehicleMenu(prompt, client);
    }
}