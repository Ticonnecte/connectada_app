import React from "react"
import { loadingPageStyles as S } from "./styles"
import theme from "@/styles/theme"
import { ActivityIndicator } from "react-native"
import { useTheme } from "styled-components/native"

export function LoadingPage() {
  const { COLORS } = useTheme()
  return (
    <S.Container>
      <ActivityIndicator color={COLORS.PRIMARY_DARK} size={70} />
    </S.Container>
  )
}
