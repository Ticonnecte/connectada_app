import React from "react"
import { useNotificationsViewModel } from "./viewmodel"
import { NotificationsView } from "./view"

export default function NotificationsScreen() {
  const methods = useNotificationsViewModel()
  return <NotificationsView {...methods} />
}
