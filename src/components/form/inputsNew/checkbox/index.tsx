import { Container, Label } from "./styles"
import * as DS from "../styles"

import { Square, SquareCheck } from "lucide-react-native"
import { useTheme } from "styled-components/native"

interface IInputCheckBoxProps<T> {
  value: T
  isSelected: boolean
  onChange: (value: T) => void
  label: string
  error?: string
}
export default function InputCheckBox<T>({ label, isSelected, value, onChange, error }: IInputCheckBoxProps<T>) {
  const { COLORS } = useTheme()

  function handleOnChange() {
    onChange(value)
  }

  return (
    <DS.Container>
      <Container onPress={handleOnChange}>
        {isSelected ? (
          <SquareCheck size={32} color={COLORS.GRAY_DARK} />
        ) : (
          <Square size={32} color={COLORS.GRAY_DARK} />
        )}
        <Label>{label}</Label>
      </Container>
      {error && (
        <DS.ErrorContainer>
          <DS.ErrorText>{error}</DS.ErrorText>
        </DS.ErrorContainer>
      )}
    </DS.Container>
  )
}
