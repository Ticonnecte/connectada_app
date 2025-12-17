import { AxiosAdapter } from "@/infra/http/axiosAdapter"
import { HealthMapView } from "./view"
import { useHealthMapViewModel } from "./viewmodel"

export function HealthMap() {
  const method = useHealthMapViewModel({ httpClient: AxiosAdapter() })
  return <HealthMapView {...method} />
}
