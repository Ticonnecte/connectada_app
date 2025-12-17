import { useInfinitePagination } from "@/hooks/useInfinitePagination"
import { queryKeys } from "@/lib/react-query"
import { getComercioByTipoUseCase } from "@/service/comercio/comercioLoja/getComercioByTipoUseCase"
import { getAllComerciosTipoUseCase } from "@/service/comercio/comerciosTipo/getAllComerciosTipoUseCase"
import { useNavigation } from "@react-navigation/native"
import { useQuery } from "@tanstack/react-query"
import { useEffect, useLayoutEffect, useState } from "react"
const comercioMockData = [
  {
    id: 1,
    title: "Padaria Central",
    categories: ["Padaria", "Cafeteria", "Confeitaria"],
    imageUrl: "https://via.placeholder.com/100",
    onPress: () => console.log("Padaria Central clicado"),
  },
  {
    id: 2,
    title: "Pet Shop Amigo Fiel",
    categories: ["Pet Shop", "Veterinário"],
    imageUrl: "https://via.placeholder.com/100",
    onPress: () => console.log("Pet Shop clicado"),
  },
  {
    id: 3,
    title: "Mercadinho Bom Preço",
    categories: ["Mercado", "Bebidas", "Hortifruti"],
    imageUrl: "https://via.placeholder.com/100",
    onPress: () => console.log("Mercadinho clicado"),
  },
  {
    id: 4,
    title: "Salão da Ana",
    categories: ["Cabeleireiro", "Beleza", "Estética"],
    imageUrl: "https://via.placeholder.com/100",
    onPress: () => console.log("Salão clicado"),
  },
]

interface CormecioLojaHomeViewModelProps {
  getComercioByTipoUseCase: ReturnType<typeof getComercioByTipoUseCase>
  id: number
  name: string
}

export function CormecioLojaHomeViewModel({
  getComercioByTipoUseCase,
  id,
  name: namePage,
}: CormecioLojaHomeViewModelProps) {
  const [inputSearch, setInputSearch] = useState("")
  const navigation = useNavigation()

  const commerceState = useInfinitePagination({
    queryKey: [queryKeys.comercioLojaHome, id, inputSearch],
    queryFn: async ({ page, limit }) => {
      // return comercioMockData
      const response = await getComercioByTipoUseCase.exec({
        tipoComercioId: id,
        value: inputSearch,
        page,
        pageSize: limit
      })


      return {
        data: response.data,
        nextPage: page + 1,
        totalPages: Math.ceil(response.totalRows / limit),
        totalItems: response.totalRows,
      }
    },
  })



  function SendComercioPage(id: number) {
    navigation.navigate("CommerceLojaDetails", { id })
  }

  useLayoutEffect(() => {
    navigation.setOptions({
      title: namePage,
    })
  }, [namePage])

  return {
    inputSearch: { value: inputSearch, set: setInputSearch },
    commerceState,
    SendComercioPage,
  }
}
