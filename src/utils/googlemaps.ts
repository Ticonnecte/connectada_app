interface Marker {
  location: string // Localização do marcador (coordenadas ou endereço)
  color?: string // Cor do marcador (ex: "red", "blue", etc.)
  label?: string // Rótulo (1 caractere: letra ou número)
}

interface MapParams {
  center: string // Localização central (endereço ou coordenadas)
  zoom: number // Nível de zoom (ex: 14)
  size: string // Tamanho da imagem (ex: "600x300")
  markers?: Marker[] // Array de marcadores
  maptype?: "roadmap" | "satellite" | "terrain" | "hybrid" // Tipo de mapa
  scale?: number // Escala para imagem de alta resolução
}

export function generateStaticMapUrl(params: MapParams): string {
  const key = process.env.EXPO_PUBLIC_GOOGLE_MAPS_API_KEY
  const urlParams = new URLSearchParams()

  // Adiciona a chave da API
  urlParams.append("key", key)

  // Adiciona os parâmetros obrigatórios
  urlParams.append("center", params.center)
  urlParams.append("zoom", String(params.zoom))
  urlParams.append("size", params.size)

  // Adiciona os marcadores, se fornecidos
  if (params.markers) {
    params.markers.forEach((marker) => {
      const markerParts: string[] = []

      if (marker.color) {
        markerParts.push(`color:${marker.color}`)
      }
      if (marker.label) {
        markerParts.push(`label:${marker.label}`)
      }

      // Adiciona a localização do marcador
      markerParts.push(marker.location)

      // Junta as partes do marcador com '|' e adiciona ao URL
      urlParams.append("markers", markerParts.join("|"))
    })
  }

  // Adiciona o tipo de mapa, se fornecido
  if (params.maptype) {
    urlParams.append("maptype", params.maptype)
  }

  // Adiciona a escala, se fornecida
  if (params.scale) {
    urlParams.append("scale", String(params.scale))
  }

  // Retorna a URL completa com a chave da API
  const mapUrl = `https://maps.googleapis.com/maps/api/staticmap?${urlParams.toString()}`

  return mapUrl
}
