import { useEffect } from "react"
import S from "./styles"
import { Feather } from "@expo/vector-icons"

type CardProductProps = {
	id: string
	photoUrl: string
	title: string
	description: string
	amount: number
	editable?: boolean
	handleDelete?: (id: string) => void
	handleEdit?: (id: string) => void
}

export function CardProduct({
	photoUrl,
	title,
	description,
	amount,
	editable,
	handleDelete,
	handleEdit,
	id,
}: CardProductProps) {
	function formatarNumero(n: number): string {
		n *= 100

		let nStr = n.toString()

		if (nStr.length > 2) {
			nStr = nStr.slice(0, -2) + "," + nStr.slice(-2)
		}

		return nStr
	}

	return (
		<S.Container>
			<S.StartContent>
				<S.Photo source={{ uri: `${photoUrl}?v=${Date.now()}` }} />
				<S.TextContent>
					<S.Title numberOfLines={2}>{title}</S.Title>
				</S.TextContent>
			</S.StartContent>
			<S.EndContent>
				<S.Description>{description}</S.Description>
				<S.EditRow>
					<S.Amount>R$ {formatarNumero(amount)}</S.Amount>
					{editable && (
						<S.IconsContainer>
							<S.IconButton
								onPress={() => {
									handleEdit?.(id)
								}}
							>
								<Feather name="edit-2" size={22} color="#155724" />
							</S.IconButton>
							<S.IconButton
								onPress={() => {
									handleDelete?.(id)
								}}
							>
								<Feather name="trash-2" size={22} color="#ee1515" />
							</S.IconButton>
						</S.IconsContainer>
					)}
				</S.EditRow>
			</S.EndContent>
		</S.Container>
	)
}
