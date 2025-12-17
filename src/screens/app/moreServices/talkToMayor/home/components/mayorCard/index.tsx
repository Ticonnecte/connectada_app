import { ChevronRight } from "lucide-react-native"
import { MayorStyles as MS } from "./styles"
import { ReactNode } from "react"

interface MayorCardProps {
  title: string
  icon: ReactNode
  onPress?: () => void
}

export function MayorCard({ title, icon, onPress }: MayorCardProps) {
  return (
    <MS.MayorButton onPress={onPress}>
      <MS.IconText>
        {icon}
        <MS.Title>{title}</MS.Title>
      </MS.IconText>

      <ChevronRight size={34} color="black" />
    </MS.MayorButton>
  )
}
