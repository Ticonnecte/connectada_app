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

export interface AgendaCulturalResponse {
  data: AgendaCultural[];
  page: number;
  totalRows: number;
  pageSize: number;
  tipoPaginacao: number;
}

export function agendaCulturalGetFilteredUseCase(httpClient: HttpClient) {
  async function exec(data: { pageSize: number; page: number }) {
    //TODO FAZER O FILTRO FUNCIONAR
    const response = await httpClient.request<AgendaCulturalResponse>({
      url: "/AgendaCultural/GetFiltered",
      params: data,
    })

    if (!response.sucesso) throw new Error(response.mensagem)

    return response.data
  }

  return { exec }
}
