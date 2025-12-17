import { ChevronRight } from "lucide-react-native"
import { WorkStyles as WS } from "./styles"
import { ReactNode } from "react"

interface WorkCardProps {
  title: string
  icon: ReactNode
  onPress?: () => void
}

export function WorkCard({ title, icon, onPress }: WorkCardProps) {
  return (
    <WS.WorkButton onPress={onPress}>
      <WS.IconText>
        {icon}
        <WS.Title>{title}</WS.Title>
      </WS.IconText>

      <ChevronRight size={34} color="black" />
    </WS.WorkButton>
  )
}
