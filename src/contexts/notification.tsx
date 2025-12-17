import React, { createContext, useContext, useState, useEffect, useRef, ReactNode } from "react"
import * as Notifications from "expo-notifications"
import { registerForPushNotificationsAsync } from "@/utils/notifications/registerForPushNotificationsAsync"
import { atualizarPushNotification } from "@/service/notificacao/atualizarPushNotification"
import { AxiosAdapter } from "@/infra/http/axiosAdapter"
import { sessionLocalStorage } from "@/infra/localStorage/sessionLocalStorage"

interface NotificationContextType {
	registerPushTokens: () => Promise<void>
	expoPushToken: string | null
	notification: Notifications.Notification | null
	error: Error | null
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined)

export const useNotification = () => {
	const context = useContext(NotificationContext)
	if (context === undefined) {
		throw new Error("useNotification must be used within a NotificationProvider")
	}
	return context
}

interface NotificationProviderProps {
	children: ReactNode
}

export const NotificationProvider: React.FC<NotificationProviderProps> = ({ children }) => {
	const [expoPushToken, setExpoPushToken] = useState<string | null>(null)
	const [notification, setNotification] = useState<Notifications.Notification | null>(null)
	const [error, setError] = useState<Error | null>(null)
	const sendExpoTokenService = atualizarPushNotification(AxiosAdapter())

	const notificationListener = useRef<Notifications.Subscription>()
	const responseListener = useRef<Notifications.Subscription>()

	async function registerPushTokens() {
		try {
			const token = await registerForPushNotificationsAsync()
			const localSession = await sessionLocalStorage.getSession()

			if (!localSession.token) return

			console.log("atualizou push token")

			setExpoPushToken(token)
			await sendExpoTokenService.exec({
				token: token,
				deviceId: localSession.device.device_id,
			})
		} catch (error: any) {
			console.log("Error ao registrar token:", error)
			setError(error)
		}
	}

	useEffect(() => {
		registerPushTokens()

		notificationListener.current = Notifications.addNotificationReceivedListener((notification) => {
			console.log("🔔 Notification Received: ", JSON.stringify(notification, null, 2))
			setNotification(notification)
		})

		responseListener.current = Notifications.addNotificationResponseReceivedListener((response) => {
			console.log(
				"🔔 Notification Response: ",
				JSON.stringify(response, null, 2),
				JSON.stringify(response.notification.request.content.data, null, 2)
			)
			// Handle the notification response here
		})

		return () => {
			if (notificationListener.current) {
				// Notifications.removeNotificationSubscription(notificationListener.current)
				notificationListener.current.remove()
			}
			if (responseListener.current) {
				// Notifications.removeNotificationSubscription(responseListener.current)
				responseListener.current.remove()
			}
		}
	}, [])

	return (
		<NotificationContext.Provider value={{ registerPushTokens, expoPushToken, notification, error }}>
			{children}
		</NotificationContext.Provider>
	)
}
