export default class Format {
    public static text(valor: unknown, label = 'texto'): string {
        if (typeof valor !== 'string' || !valor.trim()) {
            throw new Error(`${label} inválido`);
        }

        return valor.trim();
    }

    public static number(valor: unknown, label = 'número'): number {
        if (isNaN(Number(valor))) throw new Error(`${label} inválido`);
        return Number(valor);
    }
}