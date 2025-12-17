import theme from "@/styles/theme"
import { Container, ContainerForm, ContainerScrollable, Title } from "./styles"

import { KeyboardAvoidingView, Platform, StyleProp, ViewStyle, StyleSheet, Dimensions } from "react-native"
import { ScrollView } from "react-native-gesture-handler"
import { z } from "zod"
import { ThemeInterface } from "@/types/theme"
import { LoadingPage } from "../loadingPage"
import { useMemo } from "react"

type variant = "View" | "ScrowView" | "Form"
export interface IFullScreenProps {
  backgroundColor?: keyof ThemeInterface["COLORS"]
  children?: React.ReactNode
  type?: variant
  padding?: boolean
  title?: string
  style?: StyleProp<ViewStyle>
  isLoadingPage?: boolean
}

export interface IcontainerScrollable extends IFullScreenProps {
  scrollable?: boolean
  center?: boolean
}

type Icontainer = IcontainerScrollable

export default function FullScreen({
  backgroundColor = "BACKGROUND",
  children,
  padding = true,
  center = false,
  title,
  type = "View",
  style,
  isLoadingPage = false,
}: Icontainer) {
  const backgroundColorValue = theme.COLORS[backgroundColor] as keyof ThemeInterface["COLORS"]
  const component = useMemo(() => (isLoadingPage ? <LoadingPage /> : children), [isLoadingPage, children])

  switch (type) {
    case "ScrowView": {
      return (
        <ContainerScrollable
          padding={padding}
          backgroundColor={backgroundColorValue}
          contentContainerStyle={[center && styles.AllCenter, style]}
        >
          {title && <Title>{title}</Title>}
          {component}
        </ContainerScrollable>
      )
    }

    case "Form": {
      return (
        <ContainerForm
          padding={padding}
          style={{ flex: 1 }}
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          backgroundColor={backgroundColorValue}
        >
          <ScrollView contentContainerStyle={[styles.scrollViewForm, center && styles.AllCenter]}>
            {title && <Title>{title}</Title>}
            {component}
          </ScrollView>
        </ContainerForm>
      )
    }

    default: {
      return (
        <Container padding={padding} backgroundColor={backgroundColorValue} center={center} style={style}>
          {title && <Title>{title}</Title>}
          {component}
        </Container>
      )
    }
  }
}

const styles = StyleSheet.create({
  AllCenter: {
    justifyContent: "center",
    alignItems: "center",
    flex: 1,
  },
  scrollViewForm: { flexGrow: 1 },
})
