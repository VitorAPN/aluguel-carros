import { Prompt } from "prompt-sync";
import UserController from "../controllers/UserController";

type MenuAction = () => Promise<void> | void;

type MenuItem = {
    label: string;
    action: MenuAction;
}

export default class UserMenu {
    private itens: Record<string, MenuItem>;
    private userController: UserController;

    constructor(private prompt: Prompt) {
        this.userController = new UserController();
        this.itens = {
            "0": { label: "Sair para o menu principal", action: () => { console.log("Você escolheu sair"); } },
            "1": { label: "Logar no sistema", action: () => this.login() }
        }
    }

    async executar() {
        let escolha: string;
        do {
            console.log("=== Menu do Usuário ===")
            for (const [key, item] of Object.entries(this.itens)) {
                console.log(`${key} - ${item.label}`)
            }
            escolha = this.prompt("Escolha uma opção: ").trim();
            const itemSelecionado = this.itens[escolha];

            if (!itemSelecionado) {
                console.log("Opção inválida");
                continue;
            }
            await itemSelecionado.action();
        } while (escolha !== "0")

    }

    private async login() {
        console.log("==Entre com suas credenciais==")
        const email = this.prompt("Digite seu email: ");
        const senha = this.prompt("Digite sua senha: ");
        await this.userController.login({ email, senha })
    }

}