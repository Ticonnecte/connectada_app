import { DynamicIcon } from "@/components/DynamicIcon"
import { comercioHomeItemStyles as S } from "./styles"
import { ChevronRight, Trash } from "lucide-react-native"
import { useBottomSheetContext } from "@/contexts/modal/BottomSheetContext"
import { MaterialCommunityIcons } from "@expo/vector-icons"

interface comercioHomeItemProps {
	id: string
	title: string
	imageUrl: string
	openAt: string
	closeAt: string
	isPendingDelete: boolean
	goToCommerceDetails: (id: string) => void
}

export function CardMyCommerce({ id, title, imageUrl, openAt, closeAt, goToCommerceDetails }: comercioHomeItemProps) {
	return (
		<S.Container>
			<S.RowHeader onPress={() => goToCommerceDetails(id)}>
				<S.Image source={{ uri: `${imageUrl}?v=${Date.now()}` }} />
				<S.TextContent>
					<S.Title numberOfLines={1}>{title}</S.Title>
					<S.Text>
						Abre às: <S.Subtext>{openAt}</S.Subtext>
					</S.Text>
					<S.Text>
						Fecha às: <S.Subtext>{closeAt}</S.Subtext>
					</S.Text>
				</S.TextContent>
			</S.RowHeader>
		</S.Container>
	)
}
