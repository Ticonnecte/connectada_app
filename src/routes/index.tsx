import React, { useMemo } from "react"

import AppRoutes from "./app.routes"
import AuthRoutes from "./auth.routes"
import useSessionStore from "@/store/session"

export const Routes = () => {
  const {isAuthenticated} = useSessionStore()
  return useMemo(() => (isAuthenticated ? <AppRoutes /> : <AuthRoutes />), [isAuthenticated])
}
