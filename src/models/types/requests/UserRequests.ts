
type LoginRequest = {
    email: string,
    senha: string
}

type CadastroRequest = LoginRequest & { perfil: string }



export type { LoginRequest, CadastroRequest }