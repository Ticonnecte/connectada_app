import React from "react"
import { useEducationViewModel } from "./viewmodel"
import { EducationView } from "./view"

export default function EducationScreen() {
  const methods = useEducationViewModel()
  return <EducationView {...methods} />
}
