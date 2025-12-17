import * as LucideIcons from "lucide-react-native"
import { ChevronRight } from "lucide-react-native"
import { SecretariaStyles as SS } from "./styles"
import { ReactNode } from "react"
import { useTheme } from "styled-components/native"

interface SecretariaCardProps {
	title: string
	icon: keyof typeof LucideIcons
	onPress: () => void
}

export function SecretariaCardIcon({ title, icon, onPress }: SecretariaCardProps) {
	const IconComponent = LucideIcons[icon] as React.ElementType
	const { COLORS } = useTheme()

	return (
		<SS.SecretariaButton onPress={onPress}>
			<SS.IconText>
				{IconComponent && <IconComponent size={32} color={COLORS.PRIMARY_DARK} />}
				<SS.Title>{title}</SS.Title>
			</SS.IconText>
			<ChevronRight size={34} color="black" />
		</SS.SecretariaButton>
	)
}
