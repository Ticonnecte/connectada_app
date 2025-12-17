import { useNavigation } from "@react-navigation/native"

export function useMedicinesViewModel() {
  const { navigate } = useNavigation()

  function handleSendToAvailableMedications() {
    // navigate("")
  }

  function handleSendToMedicationRequest() {
    // navigate("")
  }

  function handleSendToMyMedications() {
    // navigate("")
  }

  return {
    handleSendToAvailableMedications,
    handleSendToMedicationRequest,
    handleSendToMyMedications,
  }
}
