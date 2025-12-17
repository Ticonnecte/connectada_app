import { HttpClient } from "@/types/interfaces/HttpClient"
import { useQuery } from "@tanstack/react-query"
import { dialogues, useDialogueService } from "@/service/dialogue"
import { queryKeys } from "@/lib/react-query"
import { useNavigation } from "@react-navigation/native"
import { ListDialogueUseCase } from "@/service/dialogo/ListDialogueUseCase"
import { useEffect, useMemo } from "react"
import { groupArray } from "@/utils/utils"

interface useDialoguesProps {
	ListDialogueUseCase: ReturnType<typeof ListDialogueUseCase>
}

export default function useListDialoguesViewModel({ ListDialogueUseCase }: useDialoguesProps) {
	const { navigate } = useNavigation()

	function handleSendToStatus(id: string) {
		navigate("CheckStatusDialogues", { id })
	}

	const {
		data: DialogueList = [],
		isFetching,
		error,
	} = useQuery<dialogues[]>({
		queryKey: [queryKeys.listDialogues],
		queryFn: async () => {
			try {
				const response = await ListDialogueUseCase.exec({ page: 1, pageSize: 10000000 })

				return response
			} catch (err) {
				console.error("Erro ao buscar dialogos: ", err)
				throw err
			}
		},
	})

	const listFormated = useMemo(() => {
		console.log(groupArray(DialogueList, 2))
		return groupArray(DialogueList, 2)
	}, [DialogueList])

	useEffect(() => {
		console.log(error)
	}, [error])

	return {
		DialogueList,
		isFetching,
		handleSendToStatus,
		error,
	}
}
