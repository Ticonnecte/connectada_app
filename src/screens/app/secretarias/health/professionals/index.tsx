import React from "react"
import { useProfessionalsViewModel } from "./viewmodel"
import { ProfessionalsView } from "./view"

export default function ProfessionalsScreen() {
  const methods = useProfessionalsViewModel()
  return <ProfessionalsView {...methods} />
}
