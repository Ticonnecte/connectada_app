import { useState, useEffect } from "react"
import * as Location from "expo-location"

export function useLocation() {
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let subscription: Location.LocationSubscription | null = null

    const getCurrentLocation = async () => {
      try {
        const { status } = await Location.requestForegroundPermissionsAsync()
        if (status !== "granted") {
          setError("Permissão de localização negada.")
          return
        }

        subscription = await Location.watchPositionAsync(
          {
            accuracy: Location.LocationAccuracy.Highest,
            distanceInterval: 1,
            timeInterval: 1000,
          },
          (response) => {
            setLocation({ lat: response.coords.latitude, lng: response.coords.longitude })
          }
        )
      } catch (err) {
        setError("Erro ao obter localização.")
      }
    }

    getCurrentLocation()

    return () => {
      if (subscription) {
        subscription.remove()
      }
    }
  }, [])

  return { location, error }
}
