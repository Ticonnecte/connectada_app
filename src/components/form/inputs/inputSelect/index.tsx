import React, { ComponentProps, FC, useEffect, useMemo, useState } from "react"
import { ActivityIndicator, StyleSheet, TextInputProps, View } from "react-native"
import { Dropdown } from "react-native-element-dropdown"
import AntDesign from "@expo/vector-icons/AntDesign"
import { Ionicons } from "@expo/vector-icons"
import theme from "@/styles/theme"
import { RFValue } from "react-native-responsive-fontsize"

import { ErrorContainer, ErrorText, IconContainerLeft, IconContainerRight, Label } from "./styles"

import { useTheme } from "styled-components/native"
import { Control, ControllerRenderProps, useController } from "react-hook-form"

interface InputProps {
  label?: string
  fieldName: string //deixar obrigatorio
  control: Control<any> //deixar obrigatorio
  data?: { label: string; value: any }[]
  placeholder?: string
  searchPlaceholder?: string
  error?: string
  search?: boolean
  defaultValue?: string
  leftIcon?: boolean
  secureTextEntry?: boolean
  labelColor?: "INPUT_LABEL_WHITE" | "INPUT_LABEL_BLACK"
  iconColor?: string
  iconName?: ComponentProps<typeof Ionicons>["name"]
  iconSize?: number
  containerStyle?: { [key: string]: string | number }
  isLoading?: boolean
  value?: string | number
  onChange?: (value: { label: string; value: any }) => void
  disable?: boolean
}

function InputSelect({
  label,
  labelColor = "INPUT_LABEL_WHITE",
  fieldName,
  iconName,
  iconSize = 25,
  control,
  data = [],
  onChange,
  secureTextEntry = false,
  placeholder,
  searchPlaceholder,
  disable = false,
  isLoading = false,
  search,
  error,
  value = "",
}: InputProps) {
  const theme = useTheme()

  // const [hasError, setHasError] = useState(false);
  const [isFilled, setIsFilled] = useState(false)
  const [isFocused, setIsFocused] = useState(false)

  const { field } = useController({
    control,
    defaultValue: value,
    name: fieldName ?? "",
  })
  const [isFocus, setIsFocus] = useState(false)

  const handleChange = (item: { label: string; value: any }) => {
    field.onChange(item.value)
    setIsFilled(!!item.value) // Atualiza se está preenchido após a alteração
    setIsFocused(false)
    if (onChange) onChange(item)
  }
  useEffect(() => {
    if (!value || value == field.value) return
    const newValue = data.find((item) => item.value == value) ?? {
      label: "",
      value: "",
    }

    handleChange(newValue)
  }, [value])

  const colorSecundary = useMemo(() => {
    if (error) return theme.COLORS.RED

    if (isFocused || isFilled) return theme.COLORS.SECONDARY

    return theme.COLORS.GRAY3
  }, [isFocused, error, isFilled])

  return (
    <View style={styles.container}>
      <Label color={labelColor}>{label}</Label>
      <Dropdown
        style={[styles.dropdown, { borderColor: colorSecundary }]}
        placeholderStyle={styles.placeholderStyle}
        selectedTextStyle={styles.selectedTextStyle}
        inputSearchStyle={styles.inputSearchStyle}
        iconStyle={styles.iconRight}
        data={data}
        search={search}
        maxHeight={300}
        disable={disable || isLoading}
        labelField="label"
        valueField="value"
        placeholder={!isFocus ? placeholder ?? "Selecione um item" : "..."}
        searchPlaceholder={searchPlaceholder ?? "Pesquise..."}
        value={field.value}
        onFocus={() => setIsFocus(true)}
        onBlur={() => setIsFocus(false)}
        onChange={(item) => {
          handleChange(item)
        }}
        renderRightIcon={
          !isLoading
            ? undefined
            : () => {
                return (
                  <IconContainerRight>
                    <ActivityIndicator color={theme.COLORS.SECONDARY} size={30} />
                  </IconContainerRight>
                )
              }
        }
        renderLeftIcon={() => {
          if (!iconName) return
          return (
            <IconContainerLeft hasError={!!error} isFocused={isFocused} isFilled={isFilled}>
              <Ionicons
                name={iconName}
                size={iconSize}
                color={isFocused || !!error || isFilled ? theme.COLORS.SECONDARY : theme.COLORS.GRAY3}
              />
            </IconContainerLeft>
          )
        }}
      />
      <ErrorContainer>{error && <ErrorText>{error}</ErrorText>}</ErrorContainer>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
  },
  dropdown: {
    height: RFValue(45),
    backgroundColor: theme.COLORS.INPUT,
    borderRadius: RFValue(5),

    borderBottomWidth: RFValue(2),
    borderBottomColor: theme.COLORS.GRAY,
  },
  iconRight: { marginRight: 16 },

  placeholderStyle: {
    marginLeft: 12,
    fontSize: RFValue(16),
    fontFamily: theme.FONTS.MAIN_MEDIUM,
    color: theme.COLORS.INPUT_PLACEHOLDER,
  },
  selectedTextStyle: {
    marginLeft: 12,
    fontSize: RFValue(16),
    color: theme.COLORS.GRAY3,
    fontFamily: theme.FONTS.MAIN_MEDIUM,
  },

  inputSearchStyle: {
    height: 40,
    fontSize: RFValue(16),
    fontFamily: theme.FONTS.MAIN_MEDIUM,
  },
})

export default InputSelect
