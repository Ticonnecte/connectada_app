import React from "react"
import { MoreServicesView } from "./view"
import { useMoreServicesViewModel } from "./viewmodel"

export default function MoreServicesScreen() {
  const methods = useMoreServicesViewModel()
  return <MoreServicesView {...methods} />
}
