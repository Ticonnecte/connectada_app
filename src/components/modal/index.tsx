import React, { forwardRef, useCallback, useEffect, useImperativeHandle, useRef, useState } from "react"
import { BottomSheetBackdrop, BottomSheetBackdropProps, BottomSheetModal, BottomSheetView } from "@gorhom/bottom-sheet"
import { BackHandler, StyleSheet } from "react-native"

interface CustomBottomSheetModalProps {
  children: React.ReactNode
  snapPoints: number[]
}

export interface CustomBottomSheetModalRef {
  open: () => void
  close: () => void
}

export const CustomBottomSheetModal = forwardRef<CustomBottomSheetModalRef, CustomBottomSheetModalProps>(
  ({ children, snapPoints }, ref) => {
    const bottomSheetRef = useRef<BottomSheetModal>(null)
    const [isModalOpen, setIsModalOpen] = useState(false)

    // Expõe os métodos para serem acessados de fora
    useImperativeHandle(ref, () => ({
      open: () => {
        bottomSheetRef.current?.present()
        setIsModalOpen(true)
      },
      close: () => {
        bottomSheetRef.current?.dismiss()
        setIsModalOpen(false)
      },
    }))

    const renderBackdrop = useCallback(
      (props: BottomSheetBackdropProps) => (
        <BottomSheetBackdrop
          {...props}
          style={styles.backdropContainer}
          disappearsOnIndex={-1}
          appearsOnIndex={0}
          pressBehavior="close"
        />
      ),
      []
    )

    useEffect(() => {
      const backAction = () => {
        if (isModalOpen) {
          bottomSheetRef.current?.dismiss()
          setIsModalOpen(false)

          return true // Interrompe a ação padrão do botão de voltar
        }
        return false // Permite a ação padrão caso o modal não esteja aberto
      }

      const backHandler = BackHandler.addEventListener("hardwareBackPress", backAction)

      return () => backHandler.remove() // Remove o listener ao desmontar o componente
    }, [isModalOpen])

    return (
      <BottomSheetModal
        ref={bottomSheetRef}
        backdropComponent={renderBackdrop}
        snapPoints={snapPoints}
        backgroundStyle={{ backgroundColor: "#484848" }}
        handleIndicatorStyle={{ backgroundColor: "white" }}
        handleStyle={{ backgroundColor: "#484848", borderRadius: 24 }}
      >
        <BottomSheetView style={styles.contentContainer}>{children}</BottomSheetView>
      </BottomSheetModal>
    )
  }
)

CustomBottomSheetModal.displayName = "CustomBottomSheetModal"

const styles = StyleSheet.create({
  backdropContainer: {
    position: "absolute",
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    backgroundColor: "rgba(0, 0, 0, 0.4)",
  },
  contentContainer: {
    flex: 1,
  },
})
