import { ChevronRight } from "lucide-react-native"
import { HireStyles as HS } from "./styles"
import { ReactNode } from "react"

interface HireCardProps {
  title: string
  icon: ReactNode
  onPress?: () => void
}

export function HireCard({ title, icon, onPress }: HireCardProps) {
  return (
    <HS.HireButton onPress={onPress}>
      <HS.IconText>
        {icon}
        <HS.Title>{title}</HS.Title>
      </HS.IconText>

      <ChevronRight size={34} color="black" />
    </HS.HireButton>
  )
}
