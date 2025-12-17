import { IUserSession } from "@/types/pages/auth/session"
import { create } from "zustand"

type Store = {
  statusBarColor: "dark" | "light"
  splashIsLoading: boolean
  isLoading: boolean
}

type Action = {
  setSplashIsLoading: (value: boolean) => void
  setStatusBarColor: (value: "dark" | "light") => void
  setIsLoading: (value: boolean) => void
}

const useSessionAppStore = create<Store & Action>()((set) => ({
  splashIsLoading: true,
  statusBarColor: "light",
  isLoading: false,

  setStatusBarColor: (value) => set(() => ({ statusBarColor: value })),
  setSplashIsLoading: (value) => set(() => ({ splashIsLoading: value })),
  setIsLoading: (value) => set(() => ({ isLoading: value })),
}))

export default useSessionAppStore
