import React, { useState, ComponentProps, FC, useEffect, useRef, useMemo } from "react"

import {
	Body,
	Container,
	ErrorContainer,
	ErrorText,
	IconContainerLeft,
	InputDate,
	InputDateText,
	Label,
} from "./styles"

import { Ionicons } from "@expo/vector-icons"

import { useTheme } from "styled-components/native"
import { Control, useController } from "react-hook-form"

import { areDatesEqual, formatDate } from "@/utils/formatDate"
import DateTimePicker, { DateTimePickerEvent } from "@react-native-community/datetimepicker"
interface InputProps {
	label?: string
	fieldName: string //deixar obrigatorio
	control: Control<any> //deixar obrigatorio
	placeholder?: string
	error?: string
	value?: Date
	rightIcon?: boolean
	secureTextEntry?: boolean
	labelColor?: "INPUT_LABEL_WHITE" | "INPUT_LABEL_BLACK"
	iconColor?: string
	iconName?: ComponentProps<typeof Ionicons>["name"]
	iconSize?: number
	containerStyle?: { [key: string]: string | number }
	isLoading?: boolean
	mode?: "date" | "time"
	onChangeValue?: Function
}

export default function InputPickDate({
	label,
	mode = "date",
	fieldName,
	isLoading = false,
	labelColor = "INPUT_LABEL_WHITE",
	iconName = "calendar",
	iconSize = 25,
	control,
	rightIcon,
	secureTextEntry = false,
	containerStyle,
	placeholder,
	onChangeValue = () => {},
	error,
	iconColor,
	value = new Date(),
	...rest
}: InputProps) {
	const theme = useTheme()
	const dateNow = new Date()

	const [localDate, setLocalDate] = useState(value)

	const [show, setShow] = useState(false)

	const { field } = useController({
		control,
		defaultValue: value,
		name: fieldName ?? "",
	})

	const onChange = (event: DateTimePickerEvent, selectedDate?: Date) => {
		if (!selectedDate) return setShow(false)

		setShow(false)
		setLocalDate(selectedDate)
	}

	function handleOpenInputDate() {
		setShow(true)
	}

	useEffect(() => {
		field.onChange(localDate)
	}, [localDate])

	const colorSecundary = useMemo(() => {
		if (error) return theme.COLORS.INPUT_BODY_BORDER_ERROR

		if (!areDatesEqual(field.value, dateNow)) return theme.COLORS.PRIMARY_DARK

		return theme.COLORS.GRAY_DARK
	}, [show, error, field, dateNow, localDate])

	const formatText = useMemo(() => {
		if (mode == "date") return formatDate(localDate)?.dateFormat

		return formatDate(localDate).hoursAndMinutes
	}, [localDate])

	return (
		<>
			{show && (
				<DateTimePicker testID="dateTimePicker" value={field.value} mode={mode} is24Hour={true} onChange={onChange} />
			)}
			<Container>
				<Label color={labelColor}>{label}</Label>

				<Body
					style={containerStyle}
					hasError={!!error}
					isFocused={show}
					isFilled={!areDatesEqual(field.value, dateNow)}
				>
					<IconContainerLeft hasError={!!error} isFocused={show} isFilled={!areDatesEqual(field.value, dateNow)}>
						<Ionicons name={iconName} size={iconSize} color={colorSecundary} />
					</IconContainerLeft>

					<InputDate onPress={handleOpenInputDate}>
						<InputDateText>{formatText}</InputDateText>
					</InputDate>
				</Body>
				<ErrorContainer>{error && <ErrorText>{error}</ErrorText>}</ErrorContainer>
			</Container>
		</>
	)
}
