import { HttpClient } from "@/types/interfaces/HttpClient"

export interface searchAddressUseCaseResponse {
  predictions: Prediction[]
}

export interface Prediction {
  fullAddress: string
  googleMapsPlaceId: string
}

export interface searchAddressUseCaseParams {
  input: string
  sessionToken: string
  locationBias: {
    radius: number
    center: {
      lat: number
      lng: number
    } | null
  }
}

export function searchAddressUseCase(httpClient: HttpClient) {
  async function exec(data: searchAddressUseCaseParams) {
    console.log(data)

    const response = await httpClient.request<searchAddressUseCaseResponse>({
      method: "post",
      url: "/Endereco/PlaceAutoComplete",
      data: data,
    })

    if (!response.sucesso) throw new Error(response.mensagem)

    return response.data
  }

  return { exec }
}
