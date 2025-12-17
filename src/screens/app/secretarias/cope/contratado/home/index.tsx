import React from "react"
import { WorkView } from "./view"
import { useWorkViewModel } from "./viewmodel"

export default function WorkScreen() {
  const methods = useWorkViewModel()
  return <WorkView {...methods} />
}
