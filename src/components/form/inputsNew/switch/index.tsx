import App from "@/App"
import React, { useMemo, useState } from "react"
import { Switch } from "react-native"
import { Container, Label } from "./styles"
import { useTheme } from "styled-components/native"

interface IInputSwitchProps {
  value: boolean
  onChange: (value: boolean) => void
  label: string
  error?: string
}
export default function InputSwitch({ label, value, onChange }: IInputSwitchProps) {
  const { COLORS } = useTheme()

  return (
    <Container>
      <Label>{label}</Label>
      <Switch
        trackColor={{ false: "#767577", true: COLORS.PRIMARY_DARK }}
        thumbColor={"#f4f3f4"}
        ios_backgroundColor="#3e3e3e"
        onValueChange={onChange}
        value={value}
      />
    </Container>
  )
}
