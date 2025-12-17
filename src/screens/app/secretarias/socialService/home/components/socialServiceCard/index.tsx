import { ChevronRight } from "lucide-react-native"
import { SocialServiceStyles as SS } from "./styles"
import { ReactNode } from "react"

interface SocialServiceCardProps {
  title: string
  icon: ReactNode
  onPress: () => void
}

export function SocialServiceCard({ title, icon, onPress }: SocialServiceCardProps) {
  return (
    <SS.SocialServiceButton onPress={onPress}>
      <SS.IconText>
        <SS.Icon>{icon}</SS.Icon>
        <SS.Title>{title}</SS.Title>
      </SS.IconText>
      <ChevronRight size={34} color="black" />
    </SS.SocialServiceButton>
  )
}
