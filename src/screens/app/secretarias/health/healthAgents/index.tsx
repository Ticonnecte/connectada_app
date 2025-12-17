import React from "react"
import { useAgentsViewModel } from "./viewmodel"
import { AgentsView } from "./view"

export default function AgentsScreen() {
  const methods = useAgentsViewModel()
  return <AgentsView {...methods} />
}
