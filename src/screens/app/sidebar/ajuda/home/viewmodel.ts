import { zodResolver } from "@hookform/resolvers/zod"
import { useNavigation } from "@react-navigation/native"
import { useForm } from "react-hook-form"

import { useQuery } from "@tanstack/react-query"
import { queryKeys } from "@/lib/react-query"
import useSessionStore from "@/store/session"
import { cpfApplyMask } from "@/utils/format/masks"
import { atualizarPerfilUseCase } from "@/service/user/atualizarPerfilUseCase"
import { useToastify } from "@/hooks/useToastify/provider"
import { Linking } from "react-native"

export function useAjudaViewModel() {
	const { navigate } = useNavigation()

	function sendToFaq() {
		const url = `http://faq.connectaai.com.br`
		Linking.openURL(url)
	}

	function sendToHelpMessages() {
		navigate("EmailAjuda")
	}

	function sendToTermo() {
		const url = `http://termo.connectaai.com.br/`
		Linking.openURL(url)
	}

	function sendToWhatsapp() {
		const phoneNumber = "558193996985"
		const url = `https://wa.me/${phoneNumber}`

		Linking.openURL(url)
	}

	return { sendToFaq, sendToHelpMessages, sendToWhatsapp, sendToTermo }
}
