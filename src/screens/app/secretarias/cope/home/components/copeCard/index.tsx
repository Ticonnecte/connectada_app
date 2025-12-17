import { ChevronRight } from "lucide-react-native"
import { CopeStyles as CS } from "./styles"
import { ReactNode } from "react"

interface CopeCardProps {
  title: string
  icon: ReactNode
  onPress: () => void
}

export function CopeCard({ title, icon, onPress }: CopeCardProps) {
  return (
    <CS.CopeButton onPress={onPress}>
      <CS.IconText>
        <CS.Icon>{icon}</CS.Icon>
        <CS.Title>{title}</CS.Title>
      </CS.IconText>
      <ChevronRight size={34} color="black" />
    </CS.CopeButton>
  )
}
