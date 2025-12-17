import useSessionStore from "@/store/session"
import { GreetingStyles as GS } from "./styles"
import { ScanQrCode } from "lucide-react-native"

//TODO Integrar link

export function HomeGreeting() {
  const { user, isGuest } = useSessionStore()

  return (
    <GS.GreetingContainer>
      {isGuest ? (
        <GS.GreetingText>Olá, Cidadão!</GS.GreetingText>
      ) : (
        <GS.GreetingText>
          Olá, <GS.StrongGreetingText>{user.nome}</GS.StrongGreetingText>!</GS.GreetingText>
      )}
      {/* <GS.GreetingDescriptionContainer>
        <ScanQrCode size={24} color="#104490" />
        <GS.GreetingDescriptionText>Meus protocolos</GS.GreetingDescriptionText>
      </GS.GreetingDescriptionContainer> */}
    </GS.GreetingContainer>
  )
}
