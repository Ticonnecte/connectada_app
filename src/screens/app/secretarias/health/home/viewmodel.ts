import { useNavigation } from "@react-navigation/native"

export function useHealthViewModel() {
  const { navigate } = useNavigation()

  function handleSendToHealthMap() {
    navigate("HealthMap")
  }

  function handleSendToHealthAgents() {
     navigate("Agents")
  }

  function handleSendToAppointment() {
    navigate("Appointment")
  }

  function handleSendToExams() {
     navigate("Exams")
  }

  function handleSendToMedicines() {
     navigate("Medicines")
  }

  function handleSendToUrgent() {
    // navigate("")
  }

  function handleSendToVacines() {
    // navigate("")
  }

  function handleSendToHealthSurveillance() {
    // navigate("")
  }

  function handleSendToProfessionals() {
     navigate("Professionals")
  }

  return {
    handleSendToHealthAgents,
    handleSendToAppointment,
    handleSendToExams,
    handleSendToMedicines,
    handleSendToUrgent,
    handleSendToVacines,
    handleSendToHealthSurveillance,
    handleSendToHealthMap,
    handleSendToProfessionals,
  }
}
