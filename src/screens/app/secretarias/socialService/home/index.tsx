import React from "react"
import { useSocialServiceViewModel } from "./viewmodel"
import { SocialServiceView } from "./view"

export default function SocialServiceScreen() {
  const methods = useSocialServiceViewModel()
  return <SocialServiceView {...methods} />
}
