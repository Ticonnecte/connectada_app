import { useNavigation } from "@react-navigation/native"

export function useEducationViewModel() {
  const { navigate } = useNavigation()

  function handleSendToCourses() {
    // navigate("")
  }

  function handleSendToSchoolEnrollment() {
    // navigate("")
  }

  function handleSendToPrograms() {
    // navigate("")
  }

  function handleSendToProfessionals() {
    // navigate("")
  }

  return { handleSendToCourses, handleSendToSchoolEnrollment, handleSendToPrograms, handleSendToProfessionals }
}
