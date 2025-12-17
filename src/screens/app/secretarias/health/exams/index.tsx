import React from "react"
import { useExamsViewModel } from "./viewmodel"
import { ExamsView } from "./view"

export default function ExamsScreen() {
  const methods = useExamsViewModel()
  return <ExamsView {...methods} />
}
