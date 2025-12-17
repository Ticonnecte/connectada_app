import { DynamicIcon } from "@/components/DynamicIcon"
import { comercioHomeItemStyles as S } from "./styles"
import { ChevronRight } from "lucide-react-native"

interface comercioHomeItemProps {
	title: string
	imageUrl: string
	onPress: () => void
}

export function CardComercio({ title, imageUrl, onPress }: comercioHomeItemProps) {
	return (
		<S.Container onPress={onPress} activeOpacity={0.6}>
			<S.RowHeader>
				<S.Image source={{ uri: `${imageUrl}?v=${Date.now()}` }} />
				<S.TextContent>
					<S.Title numberOfLines={2}>{title}</S.Title>
				</S.TextContent>
			</S.RowHeader>
			<S.RowFooter>
				<S.VerPerfilText numberOfLines={3}>Ver Perfil</S.VerPerfilText>
			</S.RowFooter>
		</S.Container>
	)
}
