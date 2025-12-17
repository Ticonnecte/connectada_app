import FullScreen from "@/components/fullscreen"
import { useAjudaViewModel } from "./viewmodel"
import React from "react"
import { Container, FooterContainer, Title, WhatsappButton, Text, BodyContainer } from "./styles"
import { DefaultCardNoIcon } from "@/screens/app/secretarias/components/defaultCardNoIcon"

export function AjudaView(props: ReturnType<typeof useAjudaViewModel>) {
	const { sendToFaq, sendToHelpMessages, sendToWhatsapp, sendToTermo } = props
	return (
		<FullScreen>
			<Container>
				<BodyContainer>
					<DefaultCardNoIcon title="FAQ" onPress={sendToFaq} />
					<DefaultCardNoIcon title="Termos de Uso" onPress={sendToTermo} />
				</BodyContainer>
				<FooterContainer>
					<Title>Não achou o que procurava?</Title>
					<WhatsappButton onPress={sendToWhatsapp}>
						<Text>Fale conosco no Whatsapp</Text>
					</WhatsappButton>
				</FooterContainer>
			</Container>
		</FullScreen>
	)
}
