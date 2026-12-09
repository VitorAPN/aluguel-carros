import { PoolClient } from "pg";
import { Response } from "../models/types/Response";
import { CadastroOutput } from "../models/types/outputs/VehicleOutputs";
import Format from "../helper/Format";
import { CadastroRequest } from "../models/types/requests/VehicleRequests";
import VehicleService from "../services/VehicleService";

export default class VehicleController {
    vehicleService: VehicleService;
    constructor(client: PoolClient) {
        this.vehicleService = new VehicleService(client);
    }

    async cadastrar(request: Record<string, unknown>): Promise<Response<CadastroOutput>> {
        const requestValidado: CadastroRequest = {
            quilometragem: Format.number(request.quilometragem, "quilometragem"),
            cor: Format.text(request.cor, "cor"),
            placa: Format.text(request.placa, "placa"),
            modelo: Format.text(request.modelo, "modelo"),
            ano: Format.number(request.ano, "ano"),
        }
        console.log(requestValidado);
        return await this.vehicleService.cadastrar(requestValidado);
    }
}