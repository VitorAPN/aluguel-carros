export default class Vehicle {
    _quilometragem: number;
    constructor(
        quilometragem: number,
        public cor: string,
        readonly placa: string,
        readonly modelo: string,
        readonly ano: number,
        readonly id?: number) {
        this._quilometragem = quilometragem;
    }

    public registrarQuilometragem(kmPercorridos: number) {
        if (kmPercorridos <= 0)
            throw new Error('Não pode percorrer distância negativa ou zero');

        this._quilometragem += kmPercorridos;
    }

    get quilometragem(): number {
        return this._quilometragem;
    }
}