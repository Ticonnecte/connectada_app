import { ChevronRight } from "lucide-react-native"
import { DefaultStyles as DS } from "./styles"
import { ReactNode } from "react"

interface DefaultCardProps {
  title: string
  icon: ReactNode
  onPress: () => void
}

export function DefaultCard({ title, icon, onPress }: DefaultCardProps) {
  return (
    <DS.DefaultButton onPress={onPress}>
      <DS.IconText>
        <DS.Icon>{icon}</DS.Icon>
        <DS.Title>{title}</DS.Title>
      </DS.IconText>
      <ChevronRight size={34} color="black" />
    </DS.DefaultButton>
  )
}
