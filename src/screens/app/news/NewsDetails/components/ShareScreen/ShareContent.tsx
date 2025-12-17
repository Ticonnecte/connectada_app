// shareContent.js
import React from "react"
import { Share } from "react-native"

const shareContent = async (newsID: string) => {
	try {
		// Modificando a mensagem para incluir a imagem diretamente
		const message = `Confira esta notícia incrível no nosso App: \n\n http://connectada.hie.tec.br:1409/api/Noticia/Redirect?id=${newsID}`

		const result = await Share.share({
			message: message,
		})

		if (result.action === Share.sharedAction) {
			if (result.activityType) {
				console.log("Compartilhado via:", result.activityType)
			} else {
				console.log("Compartilhamento concluído")
			}
		} else if (result.action === Share.dismissedAction) {
			console.log("Compartilhamento cancelado")
		}
	} catch (error) {
		console.error("Erro ao compartilhar:", error)
	}
}

export default shareContent // Exportando corretamente
