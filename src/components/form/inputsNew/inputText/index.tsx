import { TextInputProps } from "react-native"
import * as DS from "../styles"
import { inputTextStyle as IS } from "./styles"
import styled, { useTheme } from "styled-components/native"
import { useEffect, useState } from "react"

interface InputTextProps extends TextInputProps {
	label?: string
	placeholder?: string
	error?: string
	disabled?: boolean
	labelColor?: "INPUT_LABEL_WHITE" | "INPUT_LABEL_BLACK"
	isLoading?: boolean
}

import { Eye, EyeOff } from "lucide-react-native"

export function InputText({
	label,
	isLoading = false,
	labelColor = "INPUT_LABEL_WHITE",
	placeholder,
	error,
	value,
	disabled,
	secureTextEntry,
	...rest
}: InputTextProps) {
	const { COLORS } = useTheme()

	const [secure, setSecure] = useState(secureTextEntry)

	return (
		<DS.Container disabled={disabled}>
			{label && <DS.Label>{label}</DS.Label>}
			<DS.Body isFocused={false} isFilled={!!value} hasError={!!error}>
				<IS.InputText
					value={value}
					placeholder={placeholder}
					secureTextEntry={secure}
					placeholderTextColor={COLORS.INPUT_PLACEHOLDER}
					{...rest}
					editable={!disabled}
					cursorColor={"black"}
				/>
				{secureTextEntry && (
					<IS.EyeButton onPress={() => setSecure(!secure)}>
						{secure ? <EyeOff color={COLORS.GRAY_DARK} size={22} /> : <Eye color={COLORS.GRAY_DARK} size={22} />}
					</IS.EyeButton>
				)}
			</DS.Body>
			{error && (
				<DS.ErrorContainer>
					<DS.ErrorText>{error}</DS.ErrorText>
				</DS.ErrorContainer>
			)}
		</DS.Container>
	)
}
