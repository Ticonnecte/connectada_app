export function removeNonNumeric(str: string) {
  return str.replace(/\D/g, "")
}

export function formatToBRL(value: number) {
  if (isNaN(value)) return "R$0,00"

  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value)
}

export function capitalizeFirstLetter(string: string) {
  if (!string) return "" // Retorna uma string vazia se o valor for inválido
  return string.charAt(0).toUpperCase() + string.slice(1).toLowerCase()
}

export function wait(seconds: number) {
  return new Promise((resolve) => setTimeout(resolve, seconds * 1000))
}

export function groupArray<T>(array: T[], groupSize: number) {
  const result = []
  for (let i = 0; i < array.length; i += groupSize) {
    result.push(array.slice(i, i + groupSize))
  }
  return result
}
