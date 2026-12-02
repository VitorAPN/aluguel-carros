import { LoginRequest } from "../models/types/UserRequests";
import UserService from "../services/UserService";

export default class UserController {
    private userService: UserService;

    constructor() {
        this.userService = new UserService();
    }

    async login(request: Record<string, unknown>): Promise<void> {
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
}