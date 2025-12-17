import React from "react"
import { useCopeViewModel } from "./viewmodel"
import { CopeView } from "./view"

export default function CopeScreen() {
  const methods = useCopeViewModel()
  return <CopeView {...methods} />
}
