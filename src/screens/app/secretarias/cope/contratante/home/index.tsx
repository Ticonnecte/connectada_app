import React from "react"
import { HireView } from "./view"
import { useHireViewModel } from "./viewmodel"

export default function HireScreen() {
  const methods = useHireViewModel()
  return <HireView {...methods} />
}
