import { PoolClient } from "pg";
import { CadastroRequest } from "../models/types/requests/VehicleRequests";
import VehicleRepository from "../repositories/VehicleRepository";
import { CadastroOutput } from "../models/types/outputs/VehicleOutputs";
import { Response } from "../models/types/Response";
import Vehicle from "../models/entities/Vehicle";

export default class VehicleService {
    private vehicleRepository: VehicleRepository;
    constructor(client: PoolClient) {
        this.vehicleRepository = new VehicleRepository(client);
    }

    async cadastrar(request: CadastroRequest): Promise<Response<CadastroOutput>> {
        const veiculoEncontrado = await this.vehicleRepository.procurarPorPlaca(request.placa);
        console.log("Service:", veiculoEncontrado);
        if (veiculoEncontrado) {
            return { success: false, error: `Veículo com a placa: ${request.placa} já existe` };
        }
        const veiculoInserir = Vehicle.build(request);
        const veiculoCriado = await this.vehicleRepository.inserir(veiculoInserir);
        if (!veiculoCriado.id) {
            return { success: false, error: `Falha ao cadastrar o veículo` };
        }
        return {
            success: true,
            message: `Você cadastrou o veículo com o id: ${veiculoCriado.id}`,
            body: {
                quilometragem: veiculoCriado.quilometragem,
                cor: veiculoCriado.cor,
                placa: veiculoCriado.placa,
                modelo: veiculoCriado.modelo,
                ano: veiculoCriado.ano,
                id: veiculoCriado.id,
            }
        }
    }
}