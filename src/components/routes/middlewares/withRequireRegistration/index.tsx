import React, { useEffect } from "react"
import { View, Text } from "react-native"
import useSessionUserStore from "@/infra/store/sessionUser"
import { NavigationProp, useNavigation } from "@react-navigation/native"
import useSessionStore from "@/store/session"
import { TextDescription } from "./styles"
import { ButtonForm } from "@/components/form/buttons/Button"
import FullScreen from "@/components/fullscreen"
import { ContentBodyForm, ContentFooterForm } from "@/components/form/styles"

// Adicione JSX.IntrinsicAttributes à união do tipo P
export function withRequireRegistration<P extends {}>(Component: React.ComponentType<P>): React.FC<P> {
	return function Wrapper(props: P) {
		const { isGuest, logout } = useSessionStore()
		const navigation = useNavigation<NavigationProp<any>>()

		useEffect(() => {
			if (isGuest) {
				navigation.setOptions({
					title: "Acesso restrito",
				})
			}
		}, [navigation])

		function SentToRegisterPage() {
			logout()
		}

		if (isGuest) {
			return (
				<FullScreen>
					<ContentBodyForm>
						<TextDescription>
							Você acessou como visitante, crie uma conta para acessar essa funcionalidade.
						</TextDescription>
					</ContentBodyForm>
					<ContentFooterForm>
						<ButtonForm title="Cadastrar" onPress={SentToRegisterPage} />
					</ContentFooterForm>
				</FullScreen>
			)
		}

		return <Component {...props} />
	}
}
