import { create } from "zustand"

// Definição do tipo baseado no schema
export interface FormData {
  id?: number
  sector: string
  role: string
  skills: string[]
  competence: string[]
  experience?: number
  company: string
  placeId: string
  enderecoId: number
  startTime: string
  endTime: string
  remuneration: number
  enderecoCompleto: string
}

// Estado global com Zustand
interface FormState {
  formData: FormData
  updateFormData: (updates: Partial<FormData>) => void
}

export const useInsertVagaFormStore = create<FormState>((set) => ({
  formData: {
    id: 0,
    sector: "",
    role: "",
    skills: [],
    competence: [],
    experience: 0,
    company: "",
    placeId: "",
    enderecoCompleto: "",
    enderecoId: 0,
    startTime: "",
    endTime: "",
    remuneration: 0,
  },
  updateFormData: (updates) => set((state) => ({ formData: { ...state.formData, ...updates } })),
}))
