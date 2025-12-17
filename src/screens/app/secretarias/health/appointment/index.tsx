import React from "react"
import { useAppointmentsViewModel } from "./viewmodel"
import { AppointmentsView } from "./view"

export default function AppointmentScreen() {
  const methods = useAppointmentsViewModel()
  return <AppointmentsView {...methods} />
}
