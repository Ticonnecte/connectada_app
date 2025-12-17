import { useNavigation } from "@react-navigation/native"

export function useExamsViewModel() {
  const { navigate } = useNavigation()

  function handleSendToExamScheduling() {
    // navigate("")
  }

  function handleSendToExamRescheduling() {
    // navigate("")
  }

  function handleSendToResult() {
    // navigate("")
  }

  return {
    handleSendToExamScheduling,
    handleSendToExamRescheduling,
    handleSendToResult,
  }
}
