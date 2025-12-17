import { listNewsUseCase } from "@/service/noticia/listNewsUseCase"
import NewsHomeView from "./view"
import useNewsViewModel from "./viewmodel"
import { AxiosAdapter } from "@/infra/http/axiosAdapter"

export default function NewsScreen() {
  const viewModel = useNewsViewModel({ listNewsUseCase: listNewsUseCase(AxiosAdapter()) })
  return <NewsHomeView viewModel={viewModel} />
}
