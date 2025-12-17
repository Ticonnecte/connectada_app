export function validatorCNPJ(cnpj: string): string | null {
   // Remove todos os caracteres não numéricos
   const cnpjLimpo = cnpj.replace(/\D/g, "");

   // Verifica se tem 14 dígitos
   if (cnpjLimpo.length !== 14) {
      return null;
   }

   return cnpjLimpo;
}
