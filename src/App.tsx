import React, { useState, useMemo } from "react"
import {
  useFonts,
  Poppins_300Light,
  Poppins_400Regular,
  Poppins_500Medium,
  Poppins_600SemiBold,
  Poppins_700Bold,
  Poppins_800ExtraBold,
} from "@expo-google-fonts/poppins"

import { Routes } from "./routes"
import Splash from "./components/splash"
import { AppProviders } from "./providers"
import { AppInitializer } from "./AppInitializer"
import useSessionStore from "./store/session"
import { HomeTest } from "./contexts/modal/components/teste"

export default function App() {
  const [sessionInitialized, setSessionInitialized] = useState(false)
  const [fontsLoaded] = useFonts({
    Poppins_300Light,
    Poppins_400Regular,
    Poppins_500Medium,
    Poppins_600SemiBold,
    Poppins_700Bold,
    Poppins_800ExtraBold,
  })
  const { splashIsLoading } = useSessionStore()

  const isReady = useMemo(() => {
    return splashIsLoading && fontsLoaded && sessionInitialized
  }, [fontsLoaded, splashIsLoading, sessionInitialized])

  return (
    <AppProviders>
      {/* <HomeTest /> */}
      {!isReady && <Splash />}
      {!sessionInitialized && <AppInitializer onReady={() => setSessionInitialized(true)} />}
      {isReady && <Routes />}
    </AppProviders>
  )
}
