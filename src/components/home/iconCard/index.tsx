import { useNavigation } from "@react-navigation/native"
import * as LucideIcons from "lucide-react-native"
import { IconCardStyles as IC } from "./styles"
import { DynamicIcon } from "@/components/DynamicIcon"
import { useTheme } from "styled-components/native"

interface IconCardProps {
	title: string
	icon: keyof typeof LucideIcons
	onPress?: () => void
}

export function IconCard({ title, icon, onPress }: IconCardProps) {
	const { COLORS } = useTheme()

	return (
		<IC.Button onPress={onPress}>
			<IC.IMG>{<DynamicIcon name={icon} size={60} color={COLORS.PRIMARY_DARK} />}</IC.IMG>
			<IC.Text>{title}</IC.Text>
		</IC.Button>
	)
}
