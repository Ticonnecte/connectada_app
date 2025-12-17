import { sessionLocalStorage } from "@/infra/localStorage/sessionLocalStorage"
import useSessionStore from "@/store/session"
import { HttpClient } from "@/types/interfaces/HttpClient"
import { AuthResponse } from "./auth"
import { PIList } from "@/types/interfaces/base"
import { EnumApiToInputSelectData } from "@/utils/format/enumApi"

export function useAddressService(httpClient: HttpClient) {
  async function getBairros() {
    const response = await httpClient.request<PIList[]>({
      url: "/Endereco/GetBairrosTenant",
    })

    if (!response.sucesso) throw new Error(response.mensagem)

    return EnumApiToInputSelectData(response.data)
  }

  return { getBairros }
}
