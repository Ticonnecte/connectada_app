import { getAllComerciosTipoUseCase } from "@/service/comercio/comerciosTipo/getAllComerciosTipoUseCase"
import { CormecioLojasHomeView } from "./view"
import { CormecioLojaHomeViewModel } from "./viewmode"
import { AxiosAdapter } from "@/infra/http/axiosAdapter"
import { PageParams } from "@/types/navigation"
import { useRoute } from "@react-navigation/native"
import { getComercioByTipoUseCase } from "@/service/comercio/comercioLoja/getComercioByTipoUseCase"

export function CormecioLojaHome() {
  const {
    params: { id, name },
  } = useRoute<PageParams<"CormecioLojaHome">>()

  const methods = CormecioLojaHomeViewModel({
    getComercioByTipoUseCase: getComercioByTipoUseCase(AxiosAdapter()),
    id: id,
    name: name,
  })
  return <CormecioLojasHomeView {...methods} />
}
