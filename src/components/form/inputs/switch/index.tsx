import App from "@/App"
import React, { useMemo, useState } from "react"
import { Switch } from "react-native"
import { Container, Label } from "./styles"
import { useTheme } from "styled-components/native"

interface IInputSwitchProps {
  isEnabled: boolean
  setIsEnabled: (value: boolean) => void
  label?: string | string[]
  labelColor?: "INPUT_LABEL_WHITE" | "INPUT_LABEL_BLACK"
}
export default function InputSwitch({
  label = ["Ativo", "Inativo"],
  isEnabled,
  setIsEnabled,
  labelColor = "INPUT_LABEL_BLACK",
}: IInputSwitchProps) {
  const { COLORS } = useTheme()

  const setLabelText = useMemo(() => {
    if (!Array.isArray(label)) return label

    return isEnabled ? label[0] : label[1]
  }, [isEnabled])

  return (
    <Container>
      <Label color={labelColor}>{setLabelText}</Label>
      <Switch
        trackColor={{ false: "#767577", true: COLORS.GREEN1 }}
        thumbColor={"#f4f3f4"}
        ios_backgroundColor="#3e3e3e"
        onValueChange={setIsEnabled}
        value={isEnabled}
      />
    </Container>
  )
}
