// BottomSheetProvider.tsx
import React, { createContext, useContext, useMemo, useState, useCallback, ReactNode, FC, useEffect } from "react"
import { Sheet } from "./components/bottomSheet"

type ModalProps = Record<string, any>

export type bottomSheetPropsType = { onClose: () => void } & ModalProps

type ModalType = {
  id: string
  props: ModalProps
}

export type ModalComponent = FC<{ onClose: () => void } & ModalProps>

type BottomSheetContextType = {
  openModal: (id: string, props?: ModalProps) => void
  closeModal: () => void
  closeAllModal: () => void
  currentModal: ModalType | null
}

const BottomSheetContext = createContext<BottomSheetContextType | null>(null)

type BottomSheetProviderProps = {
  children: ReactNode
  modals: Record<string, ModalComponent>
}

export const BottomSheetProvider: FC<BottomSheetProviderProps> = ({ children, modals }) => {
  const [queue, setQueue] = useState<ModalType[]>([])

  const closeModal = useCallback(() => {
    setQueue((prev) => prev.slice(0, -1))
  }, [])

  const closeAllModal = useCallback(() => {
    setQueue([])
  }, [])

  const openModal = useCallback(
    (id: string, props: ModalProps = {}) => {
      if (!modals[id]) return

      setQueue((prev) => {
        if (prev.some((m) => m.id === id)) return prev

        return [...prev, { id, props }]
      })
    },
    [modals]
  )

  const currentModal = useMemo(() => {
    return queue.length ? queue[queue.length - 1] : null
  }, [queue])

  return (
    <BottomSheetContext.Provider value={{ openModal, closeModal, closeAllModal, currentModal }}>
      {children}
      <BottomSheetRenderer modals={modals} />
    </BottomSheetContext.Provider>
  )
}

const BottomSheetRenderer: FC<{ modals: Record<string, ModalComponent> }> = ({ modals }) => {
  const { currentModal, closeModal } = useBottomSheetContext()

  if (!currentModal) return null

  const Component = modals[currentModal.id]
  if (!Component) return null

  return <Component {...currentModal.props} onClose={closeModal} />
}

export const useBottomSheetContext = (): BottomSheetContextType => {
  const context = useContext(BottomSheetContext)
  if (!context) throw new Error("useBottomSheetContext must be used within a BottomSheetProvider")
  return context
}
