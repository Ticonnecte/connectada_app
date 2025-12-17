import { ChevronRight } from "lucide-react-native"
import { EducationStyles as ES } from "./styles"
import { ReactNode } from "react"

interface EducationCardProps {
  title: string
  icon: ReactNode
  onPress: () => void
}

export function EducationCard({ title, icon, onPress }: EducationCardProps) {
  return (
    <ES.EducationButton onPress={onPress}>
      <ES.IconText>
        <ES.Icon>{icon}</ES.Icon>
        <ES.Title>{title}</ES.Title>
      </ES.IconText>
      <ChevronRight size={34} color="black" />
    </ES.EducationButton>
  )
}
