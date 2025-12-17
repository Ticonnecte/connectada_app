import { createContext, useContext, useReducer, useState } from "react"
import { IToastifyContext, IToastifyProps, ToastifyState, initialState } from "./toastify.constants"
import { formatToastPayload, generateId } from "./toastify.utils"
import { toastifyReducer } from "./toastify.reducer"
import ToastifyView from "./toastify.view"

const ToastifyContext = createContext<IToastifyContext | undefined>(undefined)

interface ToastifyProviderProps {
  children: React.ReactNode
}

export function ToastifyProvider({ children }: ToastifyProviderProps) {
  const [state, dispatch] = useReducer(toastifyReducer, initialState)

  const createToast =
    (type: IToastifyProps["type"]) =>
    (payload: Omit<IToastifyProps, "type"> | string): number | string => {
      const formattedPayload = formatToastPayload(payload)

      const newId = formattedPayload?.id ?? generateId()

      dispatch({ type: "TOASTIFY", payload: { ...formattedPayload, type, id: newId } })

      return newId
    }

  function nextToast() {
    dispatch({ type: "NEXT" })
  }

  const toast = {
    success: createToast("success"),
    info: createToast("info"),
    warn: createToast("warn"),
    error: createToast("error"),
  }

  return (
    <ToastifyContext.Provider value={{ toast, next: nextToast, ...state }}>
      <ToastifyView {...state} next={nextToast} />
      {children}
    </ToastifyContext.Provider>
  )
}

export const useToastify = () => {
  const context = useContext(ToastifyContext)
  if (!context) {
    throw new Error("useToastify deve ser usado dentro do ToastifyProvider")
  }
  return context
}
