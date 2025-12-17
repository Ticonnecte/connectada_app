import { useNavigation } from "@react-navigation/native"

export function useWorkViewModel() {
  const { navigate } = useNavigation()

  function handleSendToSeeVacancies() {
    navigate("SeeVacancies")
  }
  function handleSendToMyCV() {
    navigate("MyCV")
  }

  return { handleSendToSeeVacancies, handleSendToMyCV }
}
