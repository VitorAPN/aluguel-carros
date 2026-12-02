import { PoolClient } from "pg";
import { LoginRequest } from "../models/types/UserRequests";

export default class UserService {
    private userRepository: UserRepository;
    constructor(client: PoolClient) {
        this.userRepository = new UserRepository(client);
    }

    async login(request: LoginRequest) {

    }
}