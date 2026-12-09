import { Prompt } from "prompt-sync";

type MenuAction = () => Promise<void> | void;

type MenuItem = {
    label: string;
    action: MenuAction;
}

export default class Menu {
    protected itens: Record<string, MenuItem>;

    constructor(
        protected prompt: Prompt,
        itens: Record<string, MenuItem>,
        readonly label: string,
        private main: boolean = false
    ) {
        this.itens = {
            "0": { label: main ? "Sair do sistema" : "Voltar para o menu principal", action: () => { console.log("Você escolheu sair"); } },
            ...itens
        }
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