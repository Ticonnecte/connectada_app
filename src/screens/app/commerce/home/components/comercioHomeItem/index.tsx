import { DynamicIcon } from "@/components/DynamicIcon"
import { comercioHomeItemStyles as S } from "./styles"
import { ChevronRight } from "lucide-react-native"

interface comercioHomeItemProps {
  text: string
  iconName: string
  onPress: () => void
}

export function ComercioHomeItem({ iconName, onPress, text }: comercioHomeItemProps) {
  return (
    <S.Container onPress={onPress} activeOpacity={0.6}>
      <S.IconContainer>
        <DynamicIcon name={iconName as any} color="white" size={30} />
      </S.IconContainer>
      <S.Title>{text}</S.Title>
      <S.ArrowContainer>
        <ChevronRight size={24} color="black" />
      </S.ArrowContainer>
    </S.Container>
  )
}
