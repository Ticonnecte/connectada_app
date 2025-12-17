import { IToastifyProps, ToastifyState } from "./toastify.constants"

type ToastifyAction = { type: "NEXT" } | { type: "TOASTIFY"; payload: IToastifyProps }

export function toastifyReducer(state: ToastifyState, action: ToastifyAction) {
    switch (action.type) {
        case "NEXT": {
            // Remove o primeiro toast da fila e mantém o "show" como true
            const newHistory = state.history.slice(1)
            return {
                ...state,
                show: true,
                history: newHistory,
            }
        }
        case "TOASTIFY": {
            const timeToClose = 3000

            const payload = action.payload
            const newCount = state.count + 1

            const newToast: IToastifyProps = {
                id: payload.id,
                title: payload?.title,
                message: payload.message,
                type: payload.type,
                duration: payload?.duration ?? timeToClose,
                isClosable: payload?.isClosable ?? true,
            }

            return {
                ...state,
                count: newCount,
                show: true,
                history: [...state.history, newToast],
            }
        }
        default:
            return state
    }
}
