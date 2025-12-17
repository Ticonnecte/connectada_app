import { getResultadoEnqueteUseCase } from "@/service/enquete/getResultadoEnqueteUseCase"
import { EnqueteApuracaoView } from "./view"
import { useEnqueteApuracaoViewmodel } from "./viewmodel"
import { AxiosAdapter } from "@/infra/http/axiosAdapter"
import { useRoute } from "@react-navigation/native"

export default function EnqueteApuracaoScreen() {
  const params = useRoute().params as { id: number }

  const methods = useEnqueteApuracaoViewmodel({
    params,
    getResultadoEnqueteUseCase: getResultadoEnqueteUseCase(AxiosAdapter()),
  })

  return <EnqueteApuracaoView {...methods} />
}
