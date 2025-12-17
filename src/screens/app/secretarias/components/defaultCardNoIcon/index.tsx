import { ChevronRight } from "lucide-react-native"
import { DefaultStyles as DS } from "./styles"
import { ReactNode } from "react"

interface DefaultCardProps {
  title: string
  onPress: () => void
}

export function DefaultCardNoIcon({ title, onPress }: DefaultCardProps) {
  return (
    <DS.DefaultButton onPress={onPress}>
      <DS.IconText>
        <DS.Title>{title}</DS.Title>
      </DS.IconText>
      <ChevronRight size={34} color="black" />
    </DS.DefaultButton>
  )
}
