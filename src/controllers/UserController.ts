import { LoginOutput } from "../models/types/outputs/UserOutputs";
import { LoginRequest, CadastroRequest } from "../models/types/requests/UserRequests";
import UserService from "../services/UserService";
import { PoolClient } from "pg";
import { Response } from "../models/types/Response";

export default class UserController {
    private userService: UserService;

    constructor(client: PoolClient) {
        this.userService = new UserService(client);
    }

    async login(request: Record<string, unknown>): Promise<Response<LoginOutput>> {
        if (typeof request.email !== 'string' || !request.email.trim()) {
            throw new Error('Email inválido');
        }

        if (typeof request.senha !== 'string' || !request.senha.trim()) {
            throw new Error('Senha inválido');
        }

        const requestValidado: LoginRequest = {
            email: request.email,
            senha: request.senha
        }

        return await this.userService.login(requestValidado);
    }

    async cadastrar(request: Record<string, unknown>) {
        if (typeof request.email !== 'string' || !request.email.trim()) {
            throw new Error('Email inválido');
        }

        if (typeof request.senha !== 'string' || !request.senha.trim()) {
            throw new Error('Senha inválido');
        }

        if (typeof request.perfil !== 'string' || !request.perfil.trim()) {
            throw new Error('Senha inválido');
        }

        const requestValidado: CadastroRequest = {
            email: request.email,
            senha: request.senha,
            perfil: request.perfil
        }

        return await this.userService.cadastrar(requestValidado);
    }
}