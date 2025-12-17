import React from "react"
import { useCemeteryViewModel } from "./viewmodel"
import { CemeteryView } from "./view"

export default function CemeteryScreen() {
  const methods = useCemeteryViewModel()
  return <CemeteryView {...methods} />
}
