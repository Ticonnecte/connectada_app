import React from "react"
import { useUrbanizationViewModel } from "./viewmodel"
import { UrbanizationView } from "./view"

export default function UrbanizationScreen() {
  const methods = useUrbanizationViewModel()
  return <UrbanizationView {...methods} />
}
