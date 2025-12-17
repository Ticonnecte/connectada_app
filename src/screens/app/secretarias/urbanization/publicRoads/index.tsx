import React from "react"
import { usePublicRoadsViewModel } from "./viewmodel"
import { PublicRoadsView } from "./view"

export default function PublicRoadsScreen() {
  const methods = usePublicRoadsViewModel()
  return <PublicRoadsView {...methods} />
}
