export function validatorCPF(cpf: string): string | null {
   // Remove todos os caracteres não numéricos
   cpf = cpf.replace(/[^\d]+/g, "");

   // Verifica se tem 11 dígitos
   if (cpf.length !== 11) return null;

   // Verifica se todos os dígitos são iguais (ex.: 111.111.111-11)
   if (/^(\d)\1+$/.test(cpf)) return null;

   const calcularDigito = (cpfParcial: string, pesos: number[]): number => {
      const soma = cpfParcial
         .split("")
         .reduce((acc, num, index) => acc + parseInt(num) * pesos[index], 0);

      const resto = soma % 11;
      return resto < 2 ? 0 : 11 - resto;
   };

   // Pesos para o cálculo dos dígitos verificadores
   const pesosPrimeiroDigito = [10, 9, 8, 7, 6, 5, 4, 3, 2];
   const pesosSegundoDigito = [11, 10, 9, 8, 7, 6, 5, 4, 3, 2];

   // Cálculo do primeiro dígito verificador
   const primeiroDigito = calcularDigito(cpf.slice(0, 9), pesosPrimeiroDigito);

   // Cálculo do segundo dígito verificador
   const segundoDigito = calcularDigito(
      cpf.slice(0, 9) + primeiroDigito,
      pesosSegundoDigito
   );

   // Verifica os dígitos calculados com os informados no CPF
   if (
      primeiroDigito === parseInt(cpf[9]) &&
      segundoDigito === parseInt(cpf[10])
   ) {
      // Retorna o CPF somente com números
      return cpf;
   }

   return null;
}
