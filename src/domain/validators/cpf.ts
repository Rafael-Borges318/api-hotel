export function cpfValido(cpf: string): boolean {
    const digitos = cpf.replace(/\D/g, '');
    if (digitos.length !== 11) return false;
    if (/^(\d)\1+$/.test(digitos)) return false;

    const calcularDigitos = (base: string, pesoInicial: number): number => {
        let soma = 0;
        for (let i = 0; i < base.length; i++) {
            soma += Number(base[i]) * (pesoInicial - i);
        }
        const resto = (soma * 10) % 11;
        return resto === 10 ? 0 : resto;
    };

    const digito1 = calcularDigitos(digitos.slice(0, 9), 10);
    const digito2 = calcularDigitos(digitos.slice(0, 10), 11);
    return digito1 === Number(digitos[9]) && digito2 === Number(digitos[10]);
}