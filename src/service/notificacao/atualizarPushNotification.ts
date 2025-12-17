import { HttpClient } from "@/types/interfaces/HttpClient"

interface atualizarPushNotificationProps {
	token: string
	deviceId: string
}

export function atualizarPushNotification(httpClient: HttpClient) {
	async function exec({ token, deviceId }: atualizarPushNotificationProps) {
		const data = {
			deviceId: deviceId,
			token: token,
		}

		console.log("api/Notificacao/InsertExpoToken");
		console.log("data:", JSON.stringify(data, null, 2));

		const response = await httpClient.request({
			url: "/Notificacao/InsertExpoToken",
			method: "post",
			data
		})

		if (!response.sucesso) throw new Error(response.mensagem)

		return response.data
	}

	return { exec }
}
