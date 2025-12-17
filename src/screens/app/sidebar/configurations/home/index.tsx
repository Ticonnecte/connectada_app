import React from "react"
import { useConfigurationsViewModel } from "./viewmodel"
import { ConfigurationsView } from "./view"

export default function ConfigurationsScreen() {
  const methods = useConfigurationsViewModel()
  return <ConfigurationsView {...methods} />
}
