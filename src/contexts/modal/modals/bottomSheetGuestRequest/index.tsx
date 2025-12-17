import { ButtonForm } from "@/components/form/buttons/Button"
import { bottomSheetPropsType, useBottomSheetContext } from "../../BottomSheetContext"
import { Sheet, styles } from "../../components/bottomSheet"
import { Container, TextDescription } from "./styles"
import { Text, View } from "react-native"

export function bottomSheetGuestRequest({ onClose }: bottomSheetPropsType) {
  const { closeAllModal } = useBottomSheetContext()
  function SentToRegisterPage() {
    closeAllModal()
  }

  return (
    <Sheet onClose={onClose} height={200}>
      <Container>
        <TextDescription>Você acessou como visitante, crie uma conta para acessar essa funcionalidade.</TextDescription>
        <ButtonForm title="Cadastrar" onPress={SentToRegisterPage} />
      </Container>
    </Sheet>
  )
}
