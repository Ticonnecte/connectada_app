import { HttpClient } from "@/types/interfaces/HttpClient"

export interface CreateDialogue {
  titulo: string
  descricao: string
  assuntoDialogoEnum: number
  enderecoId: number
  secretariaId: string
  extensaoImg?: string
  base64Img?: string
}

export function createDialogueUseCase(httpClient: HttpClient) {
  async function exec(data: CreateDialogue) {
    const response = await httpClient.request({
      url: "/Dialogo/Post",
      method: "post",
      data,
    })

    if (!response.sucesso) throw new Error(response.mensagem)

    return response.data
  }

  return { exec }
}
