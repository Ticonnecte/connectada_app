// toastify.types.ts

export const initialState: ToastifyState = {
    count: 0,
    show: false,
    history: [],
}

export const TOASTIFY_THEME_TYPES = {
    success: { iconName: "checkmark-sharp", color: "#28a745" },
    info: { iconName: "information-circle-outline", color: "#17a2b8" },
    warn: { iconName: "warning-outline", color: "#ffc107" },
    error: { iconName: "warning-outline", color: "#dc3545" },
} as const

export type ToastType = keyof typeof TOASTIFY_THEME_TYPES

export interface IToastifyProps {
    id?: number | string
    type: ToastType
    title?: string // Alterado para camelCase
    message: string
    duration?: number
    isClosable?: boolean
}

export interface ToastifyState {
    count: number
    show: boolean
    history: IToastifyProps[]
}

export interface IToastifyContext {
    toast: {
        success: (payload: Omit<IToastifyProps, "type"> | string) => number | string
        info: (payload: Omit<IToastifyProps, "type"> | string) => number | string
        warn: (payload: Omit<IToastifyProps, "type"> | string) => number | string
        error: (payload: Omit<IToastifyProps, "type"> | string) => number | string
    }
    next: () => void
    show: boolean
    history: IToastifyProps[]
}
