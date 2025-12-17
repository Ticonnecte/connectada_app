import React from "react"
import { useIlluminationViewModel } from "./viewmodel"
import { IlluminationView } from "./view"

export default function IlluminationScreen() {
  const methods = useIlluminationViewModel()
  return <IlluminationView {...methods} />
}
