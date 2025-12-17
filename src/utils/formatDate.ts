export function formatDate(value: number | string | Date) {
   let date = new Date(value).toLocaleString("pt-br", {
      timeZone: "America/Sao_Paulo",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
   });
   const dateRegex = /\b(0[1-9]|[12][0-9]|3[01])\/(0[1-9]|1[0-2])\/\d{4}\b/;

   const dateMatch = date.match(dateRegex);

   if (!dateMatch) {
      throw new Error("Formato de data inválido");
   }
   const [day, month, year] = dateMatch[0].split("/");

   // Extrair hora e minuto, se disponíveis
   const timeMatch = date.match(/(\d{2}):(\d{2})/);
   const [hours, minutes] = timeMatch ? timeMatch.slice(1) : ["00", "00"];
   return {
      full: date,
      dateFormat: `${day}/${month}/${year}`,
      hoursAndMinutes: `${hours}:${minutes}`,
      year,
      month,
      day,
      hours,
      minutes,
   };
}

export function calculateHourDifference(
   date1: number | string | Date,
   date2: number | string | Date
) {
   // Converter as datas para milissegundos
   const time1 = new Date(date1).getTime();
   const time2 = new Date(date2).getTime();

   // Calcular a diferença em milissegundos
   const diffInMilliseconds = Math.abs(time1 - time2);

   // Converter a diferença de milissegundos para horas
   const diffInHours = diffInMilliseconds / (1000 * 60 * 60);

   return diffInHours;
}

export function isOver18(date: Date) {
   const today = new Date();
   const birthDate = new Date(date);
   const age = today.getFullYear() - birthDate.getFullYear();

   // Verificar se a pessoa já fez aniversário este ano
   const hasHadBirthdayThisYear =
      today.getMonth() > birthDate.getMonth() ||
      (today.getMonth() === birthDate.getMonth() &&
         today.getDate() >= birthDate.getDate());

   return age > 18 || (age === 18 && hasHadBirthdayThisYear);
}

export function areDatesEqual(date1: Date, date2: Date) {
   return (
      date1.getFullYear() === date2.getFullYear() &&
      date1.getMonth() === date2.getMonth() &&
      date1.getDate() === date2.getDate() &&
      date1.getHours() === date2.getHours() &&
      date1.getMinutes() === date2.getMinutes()
   );
}

export function validarDataFutura(date: Date) {
   const hoje = new Date();
   hoje.setHours(0, 0, 0, 0);

   return date >= hoje;
}

export function mergeDateAndTime(
   dateOnly: string | Date,
   timeOnly: string | Date
) {
   const date = new Date(dateOnly);
   const time = new Date(timeOnly);

   return new Date(
      date.getFullYear(),
      date.getMonth(),
      date.getDate(),
      time.getHours(),
      time.getMinutes()
   );
}
