import { useRoute } from "@react-navigation/native"
import { NewsDetailsView } from "./view"
import { useNewsDetailsViewModel } from "./viewModel"
import { AxiosAdapter } from "@/infra/http/axiosAdapter"

export default function NewsDetails() {
  const route = useRoute()
  const { id } = route.params as { id: string }

  console.log("🔍 Route params:", route.params) // Para debug

  const viewModel = useNewsDetailsViewModel({
    httpClient: AxiosAdapter(),
    id,
  })

  return <NewsDetailsView viewModel={viewModel} />
}
