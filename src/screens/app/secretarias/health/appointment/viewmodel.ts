import { useNavigation } from "@react-navigation/native"

export function useAppointmentsViewModel() {
  const { navigate } = useNavigation()

  function handleSendToAppointment() {
    // navigate("")
  }
  function handleSendToRescheduling() {
    // navigate("")
  }
  function handleSendToConsultation() {
    // navigate("")
  }
  function handleSendToRegistered() {
    // navigate("")
  }
  function handleSendToHistory () {
    // navigate("")
  }
 
  return {
    handleSendToAppointment,
    handleSendToRescheduling,
    handleSendToConsultation,
    handleSendToRegistered,
    handleSendToHistory,
  }
}
