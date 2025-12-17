import * as Crypto from "expo-crypto"
import { useMemo } from "react"

export function useRandomId() {
  const searchSessionToken = useMemo(() => Crypto.randomUUID(), [])

  return { searchSessionToken }
}
