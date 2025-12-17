import React from "react"
import { useAccountViewModel } from "./viewmodel"
import { AccountView } from "./view"

export default function AccountScreen() {
  const methods = useAccountViewModel()
  return <AccountView {...methods} />
}
