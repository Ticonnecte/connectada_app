import { create } from "zustand"
import { fetchNewsDetailsService } from "./service"
interface NewsDetailsState {
  details: any | null
  isLoading: boolean
  error: string | null
  fetchNewsDetails: (newsId: string, token: string) => Promise<void>
}

const useNewsDetailsStore = create<NewsDetailsState>((set) => ({
  details: null,
  isLoading: false,
  error: null,

  fetchNewsDetails: async (newsId, token) => {
    set({ isLoading: true, error: null })
    try {
      const data = await fetchNewsDetailsService(newsId, token)
      set({ details: data, isLoading: false })
    } catch (error) {
      set({ error: "Erro ao buscar detalhes da notícia", isLoading: false })
    }
  },
}))

export default useNewsDetailsStore
