import React from "react"
import { useTheme } from "styled-components"
import { AntDesign } from "@expo/vector-icons"
import { ActivityIndicator, Vibration, TouchableOpacityProps } from "react-native"

import { variants } from "./variants"
import { Container, Title, Content } from "./styles"

interface ButtonProps extends TouchableOpacityProps {
  title: string
  onPress: () => void
  isLoading?: boolean
  disabled?: boolean
  style?: TouchableOpacityProps["style"]
  variant?: keyof typeof variants
  iconName?: keyof typeof AntDesign.glyphMap
}

export function ButtonForm({
  title,
  onPress,
  isLoading,
  iconName,
  disabled,
  variant = "primary",
  style,
  ...rest
}: ButtonProps) {
  const { COLORS } = useTheme()
  const buttonVariant = variants[variant]
  const buttonStyle = isLoading || disabled ? buttonVariant.disabled : buttonVariant.enabled

  function handleAction() {
    Vibration.vibrate(10)
    onPress()
  }

  return (
    <Container
      activeOpacity={0.8}
      isLoading={isLoading}
      isDisabled={disabled}
      disabled={isLoading || disabled}
      {...(rest as any)}
      onPress={handleAction}
      style={[buttonStyle.button, style]}
    >
      {isLoading ? (
        <ActivityIndicator color={buttonStyle.title.color} size={30} />
      ) : (
        <Content>
          {iconName && (
            <AntDesign
              size={25}
              name={iconName}
              color={buttonStyle.icon.color}
              style={{
                marginRight: 15,
              }}
            />
          )}
          <Title style={{ color: buttonStyle.title.color }}>{title}</Title>
        </Content>
      )}
    </Container>
  )
}
