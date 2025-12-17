import React from "react"
import { useMarketsViewModel } from "./viewmodel"
import { MarketsView } from "./view"

export default function MarketsScreen() {
  const methods = useMarketsViewModel()
  return <MarketsView {...methods} />
}
