import { create } from "zustand"

// Definição do tipo baseado no schema
export interface FormData {
  username: string
  nextPage: string
  history: string[]
}

// Estado global com Zustand
interface FormState extends FormData {
  set: (updates: Partial<FormData>) => void
  clear: () => void
}

export const verifyAccountStore = create<FormState>((set) => ({
  username: "",
  nextPage: "",
  history: [],
  set: (updates) => set((state) => ({ ...state, ...updates })),
  clear: () => set(() => ({ username: "", nextPage: "", history: [] })),
}))
