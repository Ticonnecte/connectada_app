import React from "react"
import { useHealthViewModel } from "./viewmodel"
import { HealthView } from "./view"

export default function HealthScreen() {
  const methods = useHealthViewModel()
  return <HealthView {...methods} />
}
