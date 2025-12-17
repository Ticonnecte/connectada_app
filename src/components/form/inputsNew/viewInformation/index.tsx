import theme from "@/styles/theme"
import { Container, Value } from "./style"
import { Label } from "../styles"

const variants = {
  white: {
    textColor: theme.COLORS.WHITE,
  },
  black: {
    textColor: theme.COLORS.BLACK,
  },
  // white: buttonWhite,
  // transparent: buttonTransparent,
}
interface IPropsViewInformation {
  label: string
  value?: string | number
  variant?: keyof typeof variants
  maxWidth?: boolean
  textCenter?: boolean
  placeholder?: string
  style?: { [key: string]: string | number }
}
export default function ViewInformation({
  label,
  value,
  variant = "white",
  maxWidth = true,
  textCenter = false,
  placeholder = "-----------------------------------------------------------------------------------------------",
  style,
}: IPropsViewInformation) {
  const ViewInformation = variants[variant]

  return (
    <Container style={style} maxWidth={maxWidth}>
      <Label>{label}</Label>

      {value ? (
        <Value textCenter={textCenter} color={ViewInformation.textColor}>
          {value}
        </Value>
      ) : (
        <Value textCenter={textCenter} color={ViewInformation.textColor} numberOfLines={1} ellipsizeMode="clip">
          {placeholder}
        </Value>
      )}
    </Container>
  )
}
