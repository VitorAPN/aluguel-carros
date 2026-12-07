type LoginOutput = {
    id: number,
    perfil: string
}

type CadastroOutput = LoginOutput & { email: string }

export type {
    LoginOutput,
    CadastroOutput
}