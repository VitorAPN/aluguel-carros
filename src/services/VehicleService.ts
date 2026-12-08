import { PoolClient } from "pg";
import { CadastroRequest } from "../models/types/requests/VehicleRequests";

export default class VehicleService {
    private vehicleRepository: VehicleRepository;
    constructor(client: PoolClient) {
        this.vehicleRepository = new VehicleRepository(client);
    }

    async cadastrar(request: CadastroRequest) {
        const veiculoEncontrado = await this.vehicleRepository.procurarPorPlaca(request.placa);
    }
}