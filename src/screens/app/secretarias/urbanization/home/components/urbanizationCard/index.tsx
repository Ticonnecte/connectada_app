import { ChevronRight } from "lucide-react-native"
import { UrbanizationStyles as US } from "./styles"
import { ReactNode } from "react"

interface UrbanizationCardProps {
  title: string
  icon: ReactNode
  onPress: () => void
}

export function UrbanizationCard({ title, icon, onPress }: UrbanizationCardProps) {
  return (
    <US.UrbanizationButton onPress={onPress}>
      <US.IconText>
        <US.Icon>{icon}</US.Icon>
        <US.Title>{title}</US.Title>
      </US.IconText>
      <ChevronRight size={34} color="black" />
    </US.UrbanizationButton>
  )
}
