import { useNavigation } from "@react-navigation/native"
import { useTheme } from "styled-components/native"
import { BackButton, Container, Title } from "./styles"
import { useCallback } from "react"
import { ChevronLeft } from "lucide-react-native"

interface IHeaderProps {
  title?: string
  back?: any
  isLoading?: boolean
}

export default function HeaderAuthRoute({ title, back, isLoading = false }: IHeaderProps) {
  const { COLORS } = useTheme()
  const navigation = useNavigation()

  const handlerGoBack = useCallback(() => {
    if (isLoading) return
    navigation.goBack()
  }, [isLoading])

  return (
    <Container>
      {back && (
        <BackButton enabled={!isLoading} onPress={handlerGoBack}>
          <ChevronLeft size={32} color={COLORS.GRAY_DARK} />
        </BackButton>
      )}

      {title && <Title>{title}</Title>}
    </Container>
  )
}
