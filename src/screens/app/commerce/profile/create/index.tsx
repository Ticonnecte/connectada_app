import { useState } from "react"
import { ComercioCreateProfileView } from "./view"
import { useComercioCreateProfileViewmodel } from "./viewmodel"
import { getAllComerciosTipoUseCase } from "@/service/comercio/comerciosTipo/getAllComerciosTipoUseCase"
import { getCategoriasComercioUseCase } from "@/service/comercio/comerciosTipo/GetCategoriasComercioUseCase"
import { AxiosAdapter } from "@/infra/http/axiosAdapter"
import { searchAddressUseCase } from "@/service/endereco/searchAddressUseCase"
import { createComercioUseCase } from "@/service/comercio/createComercioUseCase"
import { selectPlaceByGPlaceIdUseCase } from "@/service/endereco/selectPlaceByGPlaceIdUseCase"

export default function ComercioCreateProfileScreen() {
  const methods = useComercioCreateProfileViewmodel({
    getAllComerciosTipoUseCase: getAllComerciosTipoUseCase(AxiosAdapter()),
    getCategoriasComercioUseCase: getCategoriasComercioUseCase(AxiosAdapter()),
    searchAddressUseCase: searchAddressUseCase(AxiosAdapter()),
    createComercioUseCase: createComercioUseCase(AxiosAdapter()),
    selectPlaceByGPlaceIdUseCase: selectPlaceByGPlaceIdUseCase(AxiosAdapter()),
  })

  return <ComercioCreateProfileView {...methods} />
}
