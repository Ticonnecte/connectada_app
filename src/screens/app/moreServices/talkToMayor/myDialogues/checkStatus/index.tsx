// import React from "react"
// import { CheckStatusView } from "./view"
// import { useCheckStatusViewModel } from "./viewmodel"
// import { useRoute } from "@react-navigation/native"

// export default function CheckStatusScreen() {
//   const route = useRoute()
//   const { id } = route.params as { id: number }
//   const methods = useCheckStatusViewModel()
//   return <CheckStatusView {...methods} />
// }

import { useRoute } from "@react-navigation/native"
import { CheckStatusView } from "./view"
import useHistoryViewModel from "./viewmodel"
import { AxiosAdapter } from "@/infra/http/axiosAdapter"

export default function DialogueHistoryScreen() {
	const route = useRoute()
	const { id: dialogoId } = route.params as { id: string } // 🛠 Corrigido aqui

	const viewModel = useHistoryViewModel({
		httpClient: AxiosAdapter(),
		dialogoId,
	})

	return <CheckStatusView viewModel={viewModel} />
}
