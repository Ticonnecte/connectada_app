import { HttpClient } from "@/types/interfaces/HttpClient";

export interface AgendaCultural {
  titulo: string;
  descricao: string;
  dhEventoInicio: Date;
  dhEventoFinal: Date;
  link: null;
  extensaoImg: null;
  base64Img: null;
  imagemUrl: string;
  key: string;
  id: string;
  isNew: boolean;
}


export function agendaCulturalGetOneUseCase(httpClient: HttpClient) {
  async function exec(data: { id: string }) {
    //TODO FAZER O FILTRO FUNCIONAR
    const response = await httpClient.request<AgendaCultural>({
      url: "/AgendaCultural/GetOne",
      params: data,
    })

    if (!response.sucesso) throw new Error(response.mensagem)

    return response.data
  }

  return { exec }
}
