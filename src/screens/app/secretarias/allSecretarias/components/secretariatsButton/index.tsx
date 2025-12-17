import { ReactNode } from "react"
import { AllSecretariatsStyles as SS } from "./styles"

interface SecretariatsButtonProps {
	label: string
	icon: ReactNode
	onPress?: () => void
}

export function SecretariatsButton({ label, icon, onPress }: SecretariatsButtonProps) {
	return (
		<SS.SecretariatsButton onPress={onPress}>
			<SS.SecretariatsIMG>{icon}</SS.SecretariatsIMG>
			<SS.SecretariatsText>{label}</SS.SecretariatsText>
		</SS.SecretariatsButton>
	)
}
