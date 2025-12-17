import { useNavigation } from "@react-navigation/native"
import { useTheme } from "styled-components/native"
import { BackButton, Container, HeaderIMG, HomeContainer, Title } from "./styles"

import { useCallback } from "react"
import LogoHeader from "@assets/images/LogoHorizontalHeader.png"
import { ChevronLeft } from "lucide-react-native"

interface IHeaderProps {
  title?: string
  back: any
}

export default function Header({ title, back }: IHeaderProps) {
  const { COLORS } = useTheme()
  const navigation = useNavigation()

  const handlerGoBack = useCallback(() => {
    navigation.goBack()
  }, [])

  if (!back && !title)
    return (
      <HomeContainer>
        <HeaderIMG source={LogoHeader} />
      </HomeContainer>
    )

  return (
    <Container>
      {back && (
        <BackButton onPress={handlerGoBack}>
          <ChevronLeft size={32} color={COLORS.WHITE} />
        </BackButton>
      )}
      {title && <Title numberOfLines={1}>{title}</Title>}
    </Container>
  )
}
