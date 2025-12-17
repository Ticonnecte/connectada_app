import { TagStyles as TS } from "./styles"
import { X } from "lucide-react-native"

interface TagProps {
  text: string
  onPress?: () => void
}

export function Tag({ text, onPress }: TagProps) {
  return (
    <TS.Container disabled={!onPress} onPress={onPress}>
      <TS.Text>{text}</TS.Text>
      {!!onPress && (
        <TS.IconContainer>
          <X size={18} color="black" />
        </TS.IconContainer>
      )}
    </TS.Container>
  )
}
