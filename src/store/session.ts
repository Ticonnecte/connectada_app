import { create } from "zustand"
import { User } from "@/types/interfaces/configs"

const defaultUser: User = {
  id: 0,
  userName: "",
  nome: "",
  sobrenome: "",
  bairroId: 0,
  bairroNome: "",
  email: "",
  telefone: "",
  rg: "",
  cpf: "",
  orgaoExpedidor: "",
  token: "",
}

type Store = {
  user: User
  isGuest: boolean
  isLoading: boolean
  splashIsLoading: boolean
  isAuthenticated: boolean
}

type Action = {
  updateUser: (value: Partial<User>) => void
  setIsLoading: (value: boolean) => void
  setSplashIsLoading: (value: boolean) => void
  setSessionAsGuest: () => void
  setSession: (value: User) => void
  logout: () => void
}

const useSessionStore = create<Store & Action>()((set) => ({
  user: defaultUser,
  isGuest: false,
  isLoading: false,
  isAuthenticated: false,
  splashIsLoading: true,

  setIsLoading: (value) => set(() => ({ isLoading: value })),
  setSplashIsLoading: (value) => set(() => ({ splashIsLoading: value })),

  updateUser: (value) =>
    set((state) => ({
      user: {
        ...state.user,
        ...value,
      },
    })),

  setSessionAsGuest: () =>
    set(() => ({
      isGuest: true,
      isAuthenticated: true,
    })),

  setSession: (value) =>
    set(() => ({
      user: value,
      isAuthenticated: true,
      isGuest: false,
      isLoading: false,
    })),

  logout: () =>
    set(() => ({
      user: defaultUser,
      isAuthenticated: false,
      isGuest: false,
    })),
}))

export default useSessionStore
