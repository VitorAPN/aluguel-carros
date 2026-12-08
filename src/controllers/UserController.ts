import { LoginOutput } from "../models/types/outputs/UserOutputs";
import { LoginRequest, CadastroRequest } from "../models/types/requests/UserRequests";
import UserService from "../services/UserService";
import { PoolClient } from "pg";
import { Response } from "../models/types/Response";
import Format from "../helper/Format";

export default class UserController {
    private userService: UserService;

    constructor(client: PoolClient) {
        this.userService = new UserService(client);
    }

    async login(request: Record<string, unknown>): Promise<Response<LoginOutput>> {
        const requestValidado: LoginRequest = {
            email: Format.text(request.email, 'email'),
            senha: Format.text(request.senha, 'senha'),
        }

        return await this.userService.login(requestValidado);
    }

    async cadastrar(request: Record<string, unknown>) {
        const requestValidado: CadastroRequest = {
            email: Format.text(request.email, "email"),
            senha: Format.text(request.senha, "senha"),
            perfil: Format.text(request.perfil, "perfil")
        }

        return await this.userService.cadastrar(requestValidado);
    }
}