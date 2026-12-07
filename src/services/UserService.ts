import { PoolClient } from "pg";
import { LoginRequest, CadastroRequest } from "../models/types/requests/UserRequests";
import UserRepository from "../repositories/UserRepository";
import { Response } from "../models/types/Response";
import { LoginOutput, CadastroOutput } from "../models/types/outputs/UserOutputs";
import User from "../models/entities/User";

export default class UserService {
    private userRepository: UserRepository;
    constructor(client: PoolClient) {
        this.userRepository = new UserRepository(client);
    }

    async login(request: LoginRequest): Promise<Response<LoginOutput>> {
        try {
            const usuarioEncontrado = await this.userRepository.procurarPorEmail(request.email);
            if (!usuarioEncontrado?.email) {
                console.error(`Usuário com o email ${request.email} não existe`);
                return { success: false, error: `Usuário com o email ${request.email} não existe` };
            }
            const logado = usuarioEncontrado.compare(request.senha);
            if (!logado || !usuarioEncontrado.id) return { success: false, error: 'Usuário ou senha inválidos' };
            return {
                success: true,
                message: `Você está logado com o usuário de id: ${usuarioEncontrado.id}`,
                body: {
                    id: usuarioEncontrado.id,
                    perfil: usuarioEncontrado.perfil
                }
            }
        } catch (error) {
            console.error('Usuário não encontrado');
            return { success: false, error: 'Usuário ou senha inválidos' };
        }
    }

    async cadastrar(request: CadastroRequest): Promise<Response<CadastroOutput>> {
        let usuarioEncontrado: User | undefined;
        try {
            usuarioEncontrado = await this.userRepository.procurarPorEmail(request.email);
            if (usuarioEncontrado?.email) {
                console.error(`Usuário com o email ${request.email} já existe`);
                return { success: false, error: `Usuário com o email ${request.email} já existe` };
            }
        } catch (err) { }
        const novoUsuario = new User(request.email, request.senha, request.perfil);
        const retornoUser = await this.userRepository.inserir(novoUsuario);
        if (!retornoUser.id) throw new Error('Erro ao inserir usuário');
        return {
            success: true,
            message: `Você cadastrou o usuário com o usuário de id: ${retornoUser.id}`,
            body: {
                id: retornoUser.id,
                email: retornoUser.email,
                perfil: retornoUser.perfil
            }
        }
    }
}