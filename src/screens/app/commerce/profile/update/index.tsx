import { AxiosAdapter } from "@/infra/http/axiosAdapter";
import { CommerceProfileUpdateView } from "./view";
import { useCommerceProfileUpdateViewmodel } from "./viewmodel";
import { useRoute } from "@react-navigation/native";
import { updateComercioUseCase } from "@/service/comercio/updateComercioUseCase";
import { PageParams } from "@/types/navigation";
import { getAllComerciosTipoUseCase } from "@/service/comercio/comerciosTipo/getAllComerciosTipoUseCase";
import { searchAddressUseCase } from "@/service/endereco/searchAddressUseCase";
import { getCategoriasComercioUseCase } from "@/service/comercio/comerciosTipo/GetCategoriasComercioUseCase";
import { selectPlaceByGPlaceIdUseCase } from "@/service/endereco/selectPlaceByGPlaceIdUseCase";

export function CommerceProfileUpdateScreen() {
  const {
    params: { id, comercio },
  } = useRoute<PageParams<"CommerceProfileUpdate">>()

  const methods = useCommerceProfileUpdateViewmodel({
    updateComercioUseCase: updateComercioUseCase(AxiosAdapter()),
    getAllComerciosTipoUseCase: getAllComerciosTipoUseCase(AxiosAdapter()),
    searchAddressUseCase: searchAddressUseCase(AxiosAdapter()),
    getCategoriasComercioUseCase: getCategoriasComercioUseCase(AxiosAdapter()),
    selectPlaceByGPlaceIdUseCase: selectPlaceByGPlaceIdUseCase(AxiosAdapter()),
    comercioId: id,
    initialData: comercio,
  })

  return <CommerceProfileUpdateView {...methods} />
}