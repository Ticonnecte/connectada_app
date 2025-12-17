import { ChevronRight } from "lucide-react-native"
import { DialogueCardStyles as DC } from "./styles"
import { useTheme } from "styled-components/native"

interface DialogueCardProps {
	image: { uri: string }
	label: string
	status: string
	onPress: () => void
}

export function DialogueCard({ image, label, status, onPress }: DialogueCardProps) {
	const { COLORS } = useTheme()

	return (
		<DC.Button onPress={onPress}>
			<DC.IMG source={image} />
			<DC.TextRow>
				<DC.Title>{label}</DC.Title>
				<DC.Seta>
					<ChevronRight size={20} color={COLORS.PRIMARY_DARK} />
				</DC.Seta>
			</DC.TextRow>
			<DC.Desc>Status: {status} </DC.Desc>
		</DC.Button>
	)
}
