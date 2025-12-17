import React from "react"
import { AllSecretariatsView } from "./view"
import { useAllSecretariatsViewModel } from "./viewmodel"

export default function AllSecretariatsScreen() {
  const methods = useAllSecretariatsViewModel()
  return <AllSecretariatsView {...methods} />
}
