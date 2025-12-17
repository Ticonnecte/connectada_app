import React from "react"
import { useSquareViewModel } from "./viewmodel"
import { SquareView } from "./view"

export default function SquareScreen() {
  const methods = useSquareViewModel()
  return <SquareView {...methods} />
}
