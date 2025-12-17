import React, { useMemo } from "react"
import { ThemeProvider } from "styled-components/native"
import { GestureHandlerRootView } from "react-native-gesture-handler"
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context"
import { QueryClientProvider } from "@tanstack/react-query"
import { Provider } from "react-redux"

import { queryClient } from "@/lib/react-query"
import { NavigationContainer } from "@react-navigation/native"
import { TimerProvider } from "./hooks/timers/provider"
import { StatusBar } from "expo-status-bar"
import { ToastifyProvider } from "./hooks/useToastify/provider"
import { BottomSheetModalProvider } from "@gorhom/bottom-sheet"
import theme from "./styles/theme"
import { NotificationProvider } from "./contexts/notification"
import { SecretariasProvider } from "./contexts/secretarias/context"
import { ComerciosProvider } from "./contexts/comercio/context"
import * as Notifications from "expo-notifications"

import { SheetOne, SheetTwo } from "./contexts/modal/components/teste"
import { BottomSheetProvider } from "./contexts/modal/BottomSheetContext"
import { modalRegistry } from "./contexts/modal/modalRegistry"
import { AppStartupDataProvider } from "./contexts/appStartupData/appStartupDataContext"
import { Platform } from "react-native"

interface IAppProvidersProps {
	children: React.ReactNode
}
Notifications.setNotificationHandler({
	handleNotification: async () => ({
		shouldShowAlert: true,
		shouldPlaySound: true,
		shouldSetBadge: false,
		shouldShowBanner: true,
		shouldShowList: true,
	}),
})
export const AppProviders: React.FC<IAppProvidersProps> = ({ children }) => {
	return (
		<NotificationProvider>
			<AppStartupDataProvider>
				<ThemeProvider theme={theme}>
					<NavigationContainer>
						<QueryClientProvider client={queryClient}>
							<GestureHandlerRootView style={{ flex: 1 }}>
								<SafeAreaProvider>
									<ToastifyProvider>
										<BottomSheetModalProvider>
											<TimerProvider>
												<BottomSheetProvider modals={modalRegistry}>
													<SafeAreaView
														style={{
															flex: 1,
															backgroundColor: Platform.OS === "android"
																? theme.COLORS.PRIMARY_DARK
																: theme.COLORS.BACKGROUND
														}}
													>
														<StatusBar
															style={Platform.OS == "ios" ? "dark" : "light"}
															translucent
															backgroundColor={theme.COLORS.PRIMARY_DARK}
														/>
														{children}
													</SafeAreaView>
												</BottomSheetProvider>
											</TimerProvider>
										</BottomSheetModalProvider>
									</ToastifyProvider>
								</SafeAreaProvider>
							</GestureHandlerRootView>
						</QueryClientProvider>
					</NavigationContainer>
				</ThemeProvider>
			</AppStartupDataProvider>
		</NotificationProvider>
	)
}
