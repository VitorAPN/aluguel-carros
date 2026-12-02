export default class User {
    constructor(public email: string, private senha: string, readonly id?: number) {
    }

    public compare(senha: string) {
        return this.senha === senha;
    }
}