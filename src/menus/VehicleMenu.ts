import { Prompt } from "prompt-sync";
import Menu from "./Menu";
import { PoolClient } from "pg";
import VehicleController from "../controllers/VehicleController";

export default class VehicleMenu extends Menu {
    private vehicleController: VehicleController;

    constructor(prompt: Prompt, client: PoolClient) {
        const itens = {
            "1": { label: "Cadastrar veículo", action: () => this.cadastrarVeiculo() }
        }
        super(prompt, itens, "Menu de Veículos");
        this.vehicleController = new VehicleController(client);
    }

    private async cadastrarVeiculo() {

        const cor = this.prompt("Digite a cor: ");
        const placa = this.prompt("Digite a placa: ");
        const modelo = this.prompt("Digite o modelo: ");
        const ano = this.prompt("Digite o ano: ");
        const quilometragem = this.prompt("Digite a quilometragem: ")
        
        const retorno = await this.vehicleController.cadastrar({
            cor,
            placa,
            modelo,
            ano,
            quilometragem,
        })
    }
}