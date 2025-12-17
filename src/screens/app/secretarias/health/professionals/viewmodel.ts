import { useNavigation } from "@react-navigation/native"

export function useProfessionalsViewModel() {
  const { navigate } = useNavigation()

  function handleSendToAccreditation() {
    // navigate("")
  }

  function handleGoToProfessionalsBySpecialty() {
    // navigate("")
  }

  return {
    handleSendToAccreditation,
    handleGoToProfessionalsBySpecialty,
  }
}
