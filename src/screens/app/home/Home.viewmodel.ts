import { useNotification } from "@/contexts/notification"
import { queryKeys } from "@/lib/react-query"
import { getOrdemHomeUseCase } from "@/service/secretaria/getOrdemHomeUseCase"
import { useNavigation } from "@react-navigation/native"
import { useQuery } from "@tanstack/react-query"
import { useEffect, useState } from "react"
import { listNewsUseCase } from "@/service/noticia/listNewsUseCase"
import { useAppStartupData } from "@/contexts/appStartupData/appStartupDataContext"
import { getCategoriasAtivasUseCase, InfoList } from "@/service/categoriaInfo/getCategoriasAtivasUseCase"

interface HomeProps {
	getOrdemHomeUseCase: ReturnType<typeof getOrdemHomeUseCase>
	listNewsUseCase: ReturnType<typeof listNewsUseCase>
	getCategoriaAtivasUseCase: ReturnType<typeof getCategoriasAtivasUseCase>
}

export function useHomeViewModel({ getOrdemHomeUseCase, listNewsUseCase, getCategoriaAtivasUseCase }: HomeProps) {
	// const [secretarias, setSecretarias] = useState<SecretariaHome[]>([])
	const secretarias = useAppStartupData().secretariasHome //Estava só como secretarias e não secretariasHome
	const { navigate } = useNavigation()
	const { registerPushTokens } = useNotification()

	function handleSendToNewsPage() {
		navigate("News")
	}

	function handleSendToInfoPage(infoList: InfoList[]) {
		navigate("Infos", { info: infoList })
	}

	function handleSendToSecretariaPage(id: string) {
		navigate("BlankScreen", { id })
	}

	function handleSendToAllSecretariasPage() {
		navigate("SeeAllSecretariats")
	}

	useEffect(() => {
		registerPushTokens()
	}, [])

	const newsState = useQuery({
		queryKey: [queryKeys.homeListNewsHome],
		queryFn: async () => {
			const response = await listNewsUseCase.exec({ page: 1, search: "", pageSize: 5 })

			return response.data
		},
	})

	const categoriasInfo = useQuery({
		queryKey: [queryKeys.getCategoriaAtivas],
		queryFn: async () => {
			const response = await getCategoriaAtivasUseCase.exec()

			return response
		},
	})

	const applyColorIcon = (color: number) => {
		let corName
		if (color == 0) {
			corName = "#000000"
		} else if (color == 16777215) {
			corName = "#FFFFFF"
		} else if (color == 16711680) {
			corName = "#FF0000"
		} else if (color == 32768) {
			corName = "#008000"
		} else if (color == 255) {
			corName = "#0000FF"
		} else if (color == 16776960) {
			corName = "#FFFF00"
		} else if (color == 65535) {
			corName = "#00FFFF"
		} else if (color == 16711935) {
			corName = "#FF00FF"
		} else if (color == 13882323) {
			corName = "#D3D3D3"
		} else if (color == 11184810) {
			corName = "#A9A9A9"
		} else if (color == 16753920) {
			corName = "#FFA500"
		} else if (color == 9127187) {
			corName = "#8B4513"
		} else if (color == 16761035) {
			corName = "#FFC0CB"
		} else if (color == 8388736) {
			corName = "#800080"
		} else if (color == 8900331) {
			corName = "#87CEEB"
		} else if (color == 3329330) {
			corName = "#32CD32"
		} else if (color == 16766720) {
			corName = "#FFD700"
		} else if (color == 16119260) {
			corName = "#F5F5DC"
		} else if (color == 128) {
			corName = "#000080"
		} else if (color == 8421376) {
			corName = "#808000"
		}

		return corName
	}

	return {
		newsState,
		secretarias,
		handleSendToNewsPage,
		handleSendToSecretariaPage,
		handleSendToAllSecretariasPage,
		categoriasInfo,
		handleSendToInfoPage,
		applyColorIcon,
	}
}
