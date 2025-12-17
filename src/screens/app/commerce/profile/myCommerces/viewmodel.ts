import { useBottomSheetContext } from "@/contexts/modal/BottomSheetContext"
import { useToastify } from "@/hooks/useToastify/provider"
import { queryClient, queryKeys } from "@/lib/react-query"
import { deleteMyCommercesUseCase } from "@/service/comercio/deleteMyCommerceUseCase"
import { getMyCommercesUseCase } from "@/service/comercio/getMyCommercesUseCase"
import { useNavigation } from "@react-navigation/native"
import { useMutation, useQuery } from "@tanstack/react-query"

type Props = {
	getMyCommercesUseCase: ReturnType<typeof getMyCommercesUseCase>
	deleteMyCommerceUseCase: ReturnType<typeof deleteMyCommercesUseCase>
}

export function useMyCommercesViewModel({ getMyCommercesUseCase, deleteMyCommerceUseCase }: Props) {
	const { navigate } = useNavigation()
	const { toast } = useToastify()
	const { closeModal } = useBottomSheetContext()

	const {
		data: myCommerces = [],
		isFetching,
		error,
	} = useQuery({
		queryKey: [queryKeys.myCommerces], // Considere mudar o nome da chave se for de "comercios"
		queryFn: async () => {
			// return mockData
			const response = await getMyCommercesUseCase.exec({ page: 1, pageSize: 1000 })

			return response.data
		},
	})

	const deleteMyCommerceMutation = useMutation({
		mutationFn: async ({ id }: { id: string }) => {
			await deleteMyCommerceUseCase.exec({ id })
		},
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: [queryKeys.myCommerces] })
			toast.success("Comércio deletado com sucesso!")
			closeModal()
		},
		onError: (error: any) => {
			toast.error(error?.message || "Erro ao deletar comércio");
		}
	})

	async function deleteMyCommerce(id: string) {
		await deleteMyCommerceMutation.mutateAsync({ id });
	}

	function goToCommerceDetails(id: string) {
		navigate("CommerceProfileDetails", { id })
	}

	function goToProfileCreate() {
		navigate("CommerceCreateProfile")
	}

	return {
		myCommerces,
		isFetching,
		goToCommerceDetails,
		goToProfileCreate,
		deleteMyCommerce,
		isPendingDeleteMyCommerce: deleteMyCommerceMutation.isPending,
	}
}
