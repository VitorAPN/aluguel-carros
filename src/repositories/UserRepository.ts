import { PoolClient, QueryResult } from "pg";
import User from "../models/entities/User";
import { UsuarioDB } from "../models/types/database/UsuarioDB";

export default class UserRepository {
    constructor(private readonly client: PoolClient) { }

    async procurarPorEmail(email: string): Promise<User | undefined> {
        try {
            const usuarioResult: QueryResult<UsuarioDB> =
                await this.client.query<UsuarioDB>(
                    `SELECT * FROM users WHERE email ILIKE $1`,
                    [email]
                )
            const usuarioRaw: UsuarioDB | undefined = usuarioResult.rows[0];
            if (!usuarioRaw) {
                return undefined;
            }
            const user = new User(usuarioRaw.email, usuarioRaw.senha, usuarioRaw.perfil, usuarioRaw.id);
            return user;
        } catch (error) {
            console.error(error);
            throw new Error('Erro ao conectar com o banco de dados');
        }
    }

    async inserir(user: User): Promise<User> {
        const usuarioId: QueryResult<{ id: number }> = await this.client.query<{ id: number }>(
            'INSERT INTO users (email, senha, perfil) VALUES ($1, $2, $3) returning id',
            [user.email, user.senha, user.perfil]);
        if (!usuarioId?.rows[0]?.id) throw new Error("Falha ao inserir")
        const usuarioCriado = new User(user.email, user.senha, user.perfil, usuarioId.rows[0].id)
        return usuarioCriado;
    }
}