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
            const user = User.build(usuarioRaw);
            return user;
        } catch (error) {
            console.error(error);
            throw new Error('Erro ao conectar com o banco de dados');
        }
    }

    async inserir(user: User): Promise<User> {
        const usuarioId: QueryResult<UsuarioDB> = await this.client.query<UsuarioDB>(
            'INSERT INTO users (email, senha, perfil) VALUES ($1, $2, $3) returning id, email, senha, perfil',
            [user.email, user.senha, user.perfil]);
        if (!usuarioId?.rows[0]?.id) throw new Error("Falha ao inserir")
        const usuarioRaw = usuarioId.rows[0]
        const usuarioCriado = User.build(usuarioRaw)
        return usuarioCriado;
    }
}