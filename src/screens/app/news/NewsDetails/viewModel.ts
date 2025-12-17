import { HttpClient } from "@/types/interfaces/HttpClient"
import { useQuery } from "@tanstack/react-query"
import { useNewsDetailsService, news } from "@/service/newsDetails"

interface useNewsDetailsViewModelProps {
  httpClient: HttpClient
  id: string
}

export function useNewsDetailsViewModel({ httpClient, id }: useNewsDetailsViewModelProps) {
  const { getOneNews } = useNewsDetailsService(httpClient)

  const {
    data: news,
    isFetching,
    error,
  } = useQuery<news>({
    queryKey: ["newsDetails", id],
    queryFn: async () => {
      console.log("🔍 Buscando dados para a notícia com ID:", id)
      try {
        return await getOneNews(id)
      } catch (err) {
        console.error("Erro ao buscar dados da notícia:", err)
        throw err
      }
    },
    enabled: !!id, // Garantir que só vai buscar se newsId estiver definido
  })

  return { news, isFetching, error }
}
