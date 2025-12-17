import { getAllComerciosTipoUseCase } from "@/service/comercio/comerciosTipo/getAllComerciosTipoUseCase"
import { CormecioHomeView } from "./view"
import { CormecioHomeViewModel } from "./viewmode"
import { AxiosAdapter } from "@/infra/http/axiosAdapter"

export function CormecioHome() {


  const methods = CormecioHomeViewModel({ getAllComerciosTipoUseCase: getAllComerciosTipoUseCase(AxiosAdapter()) })
  return <CormecioHomeView {...methods} />
}
