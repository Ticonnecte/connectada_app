import theme from "@styles/theme"
import { IUserSession } from "@/types/pages/auth/session"
import { set } from "zod"
import { create } from "zustand"
import useSessionAppStore from "./sessionApp"

type Store = {
  // id?: number | string;
  name?: string
  email?: string
  token?: string
  isRegistered: boolean
  isAuthenticated: boolean
}

type Action = {
  // setId: (value: number) => void;
  setName: (value: string) => void
  setToken: (value: string) => void
  setSession: (value: IUserSession) => void
  logout: () => void
}

const useSessionUserStore = create<Store & Action>()((set) => ({
  isAuthenticated: false,
  isRegistered: true,
  name: "",
  email: "",
  token: "",

  setName: (value) => set(() => ({ name: value })),
  setToken: (value) => set(() => ({ token: value })),
  setSession: (value) =>
    set(() => {
      return {
        isAuthenticated: true,
        name: value.name,
        token: value.token,
        email: value.email,
        isRegistered: value.isRegistered,
      }
    }),
  logout: () =>
    set(() => {
      return {
        id: 0,
        isAuthenticated: false,
        token: "",
        name: "",

        isRegistered: true,
      }
    }),
}))

export default useSessionUserStore
