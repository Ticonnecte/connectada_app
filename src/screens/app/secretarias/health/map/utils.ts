import { Coordenadas } from "@/service/health"

export function calcularCentro(coordenadas: Coordenadas[]): Coordenadas {
  if (coordenadas.length === 0) return { lat: 0, lng: 0 }

  const soma = coordenadas.reduce(
    (acc, { lat, lng }) => {
      acc.lat += lat
      acc.lng += lng
      return acc
    },
    { lat: 0, lng: 0 }
  )

  return {
    lat: soma.lat / coordenadas.length,
    lng: soma.lng / coordenadas.length,
  }
}

export function verificarStatusUnidade(horarioInicio: string, horarioFinal: string): boolean {
  const dataAtual = new Date()
  const horarioAtual = dataAtual.toISOString()?.substring(11, 16) // Formato HH:mm

  const horarioInicioDia = new Date(`1970-01-01T${horarioInicio}Z`).getTime()
  const horarioFinalDia = new Date(`1970-01-01T${horarioFinal}Z`).getTime()
  const horarioAtualDia = new Date(`1970-01-01T${horarioAtual}:00Z`).getTime()

  return horarioAtualDia >= horarioInicioDia && horarioAtualDia <= horarioFinalDia
}
