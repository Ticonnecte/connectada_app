export function validarNumeroCelular(numero: string) {
   // Remove espaços e caracteres especiais
   const numeroLimpo = numero.replace(/[\s()-]/g, "");

   // Expressão regular para validar números de telefone internacional
   const regexCelular = /^\+\d{1,3}\d{10,14}$/;

   return regexCelular.test(numeroLimpo);
}
