import { PoolClient, QueryResult } from "pg";
import Vehicle from "../models/entities/Vehicle";
import { VehicleDB } from "../models/types/database/VeiculoDB";

export default class VehicleRepository {
    constructor(private readonly client: PoolClient) { }

    async procurarPorPlaca(placa: string): Promise<Vehicle | undefined> {
        try {
            const vehicleResult: QueryResult<VehicleDB> =
                await this.client.query<VehicleDB>(
                    `SELECT * FROM users WHERE email ILIKE $1`,
                    [placa]
                )
            const vehicleRaw: VehicleDB | undefined = vehicleResult.rows[0];
            if (!vehicleRaw) {
                return undefined;
            }
            const user = new Vehicle();
            return user;
        } catch (error) {
            console.error(error);
            throw new Error('Erro ao conectar com o banco de dados');
        }
    }
}