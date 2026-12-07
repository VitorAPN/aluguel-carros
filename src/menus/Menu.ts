import { Prompt } from "prompt-sync";

type MenuAction = () => Promise<void> | void;

type MenuItem = {
    label: string;
    action: MenuAction;
}

export default class UserMenu {
    private itens: Record<string, MenuItem>;

    constructor(private prompt: Prompt, itens: Record<string, MenuItem>, readonly label: string) {
        this.itens = itens
    }

    async executar(): Promise<void> {
        let escolha: string;
        do {
            console.log(`===${this.label}===`)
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
        return
    }
}