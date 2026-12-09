import { PoolClient, QueryResult } from "pg";
import Vehicle from "../models/entities/Vehicle";
import { VehicleDB } from "../models/types/database/VeiculoDB";

export default class VehicleRepository {
    constructor(private readonly client: PoolClient) { }

    async procurarPorPlaca(placaInput: string): Promise<Vehicle | undefined> {
        console.log("placaInput:", placaInput);
        let vehicleResult: QueryResult<VehicleDB> | undefined = undefined;
        try {
            vehicleResult =
                await this.client.query<VehicleDB>(
                    `SELECT * FROM vehicles WHERE placa LIKE $1`,
                    [placaInput]
                )
        } catch (err) {
            console.log(err);
        }

        if (!vehicleResult) return undefined

        const vehicleRaw: VehicleDB | undefined = vehicleResult?.rows[0];

        console.log("vehicleRaw", vehicleRaw);
        if (!vehicleRaw) {
            return undefined;
        }

        const vehicle = Vehicle.build(vehicleRaw);
        return vehicle;

    }

    async inserir(veiculo: Vehicle) {
        console.log(veiculo);
        const veiculoId: QueryResult<VehicleDB> = await this.client.query<VehicleDB>(
            `INSERT INTO vehicles 
            (quilometragem, cor, placa, modelo, ano)
             VALUES ($1, $2, $3, $4, $5) returning id, 
            quilometragem, cor, placa, modelo, ano`,
            [
                veiculo.quilometragem,
                veiculo.cor,
                veiculo.placa,
                veiculo.modelo,
                veiculo.ano,
            ]);
        if (!veiculoId?.rows[0]?.id) throw new Error("Falha ao inserir")
        const veiculoRaw = veiculoId.rows[0]
        const veiculoCriado = Vehicle.build(veiculoRaw)
        return veiculoCriado;
    }
}