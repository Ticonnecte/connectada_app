import { LoginAsGuestView } from "./view"
import { useLoginAsGuestViewModel } from "./viewmodel"

export function LoginAsGuest() {
  const methods = useLoginAsGuestViewModel()
  return <LoginAsGuestView {...methods} />
}
