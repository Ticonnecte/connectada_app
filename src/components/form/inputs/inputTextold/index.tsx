import React, { useState, ComponentProps, FC, useEffect, useRef, useMemo } from "react"

import {
  Body,
  Container,
  ErrorContainer,
  ErrorText,
  IconContainerLeft,
  IconContainerRight,
  InputText,
  Label,
} from "./styles"
import { ActivityIndicator, Animated, TextInputProps, TouchableOpacity } from "react-native"
import { Ionicons } from "@expo/vector-icons"

import { useTheme } from "styled-components/native"
import { Control, ControllerRenderProps, useController } from "react-hook-form"
import { maskPhoneNumber } from "@/utils/format/masks"

interface InputProps extends TextInputProps {
  mask?: keyof typeof masks
  label?: string
  fieldName: string //deixar obrigatorio
  control: Control<any> //deixar obrigatorio
  placeholder?: string
  error?: string
  disabled?: boolean
  defaultValue?: string
  rightIcon?: boolean
  leftIcon?: boolean
  secureTextEntry?: boolean
  labelColor?: "INPUT_LABEL_WHITE" | "INPUT_LABEL_BLACK"
  iconColor?: string
  iconName?: ComponentProps<typeof Ionicons>["name"]
  iconSize?: number

  containerStyle?: { [key: string]: string | number }
  isLoading?: boolean
}

const masks = {
  phone: (field: ControllerRenderProps<any, string>) => {
    const phoneNumberFormated = maskPhoneNumber(field.value)
    if (!phoneNumberFormated) return

    field.onChange(phoneNumberFormated)
  },
}

const Input: FC<InputProps> = ({
  label,
  fieldName,
  isLoading = false,
  mask,
  labelColor = "INPUT_LABEL_WHITE",
  iconName,
  iconSize = 25,
  control,
  rightIcon,
  leftIcon,
  secureTextEntry = false,
  containerStyle,
  placeholder,
  disabled = false,
  onChangeText = () => {},
  error,
  iconColor,
  value = "",
  ...rest
}) => {
  const theme = useTheme()

  // const [hasError, setHasError] = useState(false);
  const [isFilled, setIsFilled] = useState(false)
  const [isFocused, setIsFocused] = useState(false)
  const [secury, setSecury] = useState(secureTextEntry)

  const { field } = useController({
    control,
    defaultValue: value,
    name: fieldName ?? "",
  })

  const maskSelected = mask ? masks[mask] : () => {}

  const handleFocus = () => {
    setIsFocused(true)
  }
  const handleBlur = () => {
    setIsFocused(false)

    setIsFilled(!!field.value)
  }

  const colorSecundary = useMemo(() => {
    if (error) return theme.COLORS.RED

    if (isFocused || isFilled) return theme.COLORS.SECONDARY

    return theme.COLORS.GRAY3
  }, [isFocused, error, isFilled])
  return (
    <Container>
      <Label color={labelColor}>{label}</Label>
      <Body style={containerStyle} hasError={!!error} isFocused={isFocused} isFilled={isFilled}>
        {iconName && (
          <IconContainerLeft hasError={!!error} isFocused={isFocused} isFilled={isFilled}>
            <Ionicons name={iconName} size={iconSize} color={colorSecundary} />
          </IconContainerLeft>
        )}
        <InputText
          editable={!disabled}
          value={field.value}
          onChangeText={(text) => {
            onChangeText(text)
            field.onChange(text)
          }}
          placeholder={placeholder}
          defaultValue={value}
          placeholderTextColor={theme.COLORS.INPUT_PLACEHOLDER}
          onFocus={handleFocus}
          onBlur={(e) => {
            if (mask) maskSelected(field)
            field.onBlur()
            handleBlur()
          }}
          // selectionColor="gray"
          hasError={!!error}
          isFocused={isFocused}
          isFilled={isFilled}
          secureTextEntry={secury}
          underlineColorAndroid="transparent"
          {...rest}
        />
        {!isLoading && rightIcon && (
          <IconContainerRight>
            <TouchableOpacity onPress={() => setSecury(!secury)}>
              <Ionicons
                name={secury ? "eye" : "eye-off"}
                size={iconSize}
                color={iconColor || theme.COLORS.GRAY2}
                style={{ padding: 5 }}
              />
            </TouchableOpacity>
          </IconContainerRight>
        )}
        {isLoading && (
          <IconContainerRight>
            <ActivityIndicator color={iconColor || theme.COLORS.SECONDARY} size={30} />
          </IconContainerRight>
        )}
      </Body>

      <ErrorContainer>{error && <ErrorText>{error}</ErrorText>}</ErrorContainer>
    </Container>
  )
}

export default Input
