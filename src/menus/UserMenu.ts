import { Prompt } from "prompt-sync";
import UserController from "../controllers/UserController";
import { PoolClient } from "pg";
import Menu from "./Menu";

export default class UserMenu extends Menu {
    private userController: UserController;
    private usuarioLogado: { id: number, perfil: string } | undefined;

    constructor(prompt: Prompt, client: PoolClient) {
        const itens = {
            "0": { label: "Sair para o menu principal", action: () => { console.log("Você escolheu sair"); } },
            "1": { label: "Logar no sistema", action: () => this.login() },
            "2": { label: "Logout do sistema", action: () => this.logout() },
            "3": { label: "Ver se estou logado", action: () => { this.estouLogado() } },
            "4": { label: "Cadastrar usuário", action: () => this.cadastrarUsuario() }
        }
        super(prompt, itens, "Menu do Usuário")
        this.usuarioLogado = undefined;
        this.userController = new UserController(client);
    }

    private async login() {
        console.log("==Entre com suas credenciais==")
        const email = this.prompt("Digite seu email: ");
        const senha = this.prompt("Digite sua senha: ");
        const retorno = await this.userController.login({ email, senha })
        if (!retorno.success) {
            console.error(retorno.error)
            return;
        }
        if (!retorno.body) console.error("Falha ao obter uma resposta");
        this.usuarioLogado = { id: retorno.body!.id, perfil: retorno.body!.perfil }
    }

    private estouLogado(): boolean {
        if (!this.usuarioLogado) {
            console.error("Você não está logado!");
            return false;
        }
        console.log(`Você está logado com o perfil ${this.usuarioLogado.perfil}`);
        return true;
    }

    private logout() {
        if (!this.estouLogado()) {
            return;
        }
        this.usuarioLogado = undefined;
        console.log("Você foi deslogado!")
    }

    private async cadastrarUsuario() {
        if (!this.estouLogado()) return;
        const email = this.prompt("Digite o email: ");
        const senha = this.prompt("Digite a senha: ");
        const perfil = this.prompt("Digite o perfil: ");
        const retorno = await this.userController.cadastrar({ email, senha, perfil })
    }

}