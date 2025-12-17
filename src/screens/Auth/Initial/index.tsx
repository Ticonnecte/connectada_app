import React from "react"
import useInitialViewModel from "./viewmodel"
import { InitialView } from "./view"

export const userService = { getUser: () => {} }




export default function Initial() {
  const methods = useInitialViewModel(userService)
  return <InitialView {...methods} />
}
