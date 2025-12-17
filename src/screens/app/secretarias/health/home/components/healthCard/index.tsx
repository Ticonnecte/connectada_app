import { ReactNode } from "react"
import { HealthStyles as HS } from "./styles"
import { ChevronRight, Hospital } from "lucide-react-native"
interface HealthCardProps {
  title: string
  icon: ReactNode
  onPress: () => void
}

export function HealthCard({ title, onPress, icon }: HealthCardProps) {
  return (
    <HS.HealthButton onPress={onPress}>
      <HS.IconText>
        <HS.Icon>{icon}</HS.Icon>
        <HS.Title>{title}</HS.Title>
      </HS.IconText>
      <ChevronRight size={34} color="black" />
    </HS.HealthButton>
  )
}
