import { useNavigation } from "@react-navigation/native"

export function useHireViewModel() {
  const { navigate } = useNavigation()

  function handleSendToOpenVacancies() {
    navigate("CreateVacanciesStepOne")
  }

  function handleSendToMyVacancies() {
    navigate("MyVacancies")
  }

  function handleSendToBankCV() {
    navigate("BankCV")
  }

  return { handleSendToOpenVacancies, handleSendToMyVacancies, handleSendToBankCV }
}
