type UserObjeto = {
    id?: number,
    email: string,
    senha: string,
    perfil: string
}

export default class User {
    private _perfil: string;

    constructor(public email: string, private _senha: string, perfil: string, readonly id?: number) {
        this._perfil = perfil
    }

    public compare(senha: string): boolean {
        return this.senha === senha;
    }

    get perfil() {
        return this._perfil
    }

    get senha() {
        return this._senha
    }

    static build(user: UserObjeto): User {
        const {
            email,
            senha,
            perfil,
            id,
        } = user
        return new User(
            email,
            senha,
            perfil,
            id
        );
    }

}