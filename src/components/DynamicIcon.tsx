import React from "react"
import * as LucideIcons from "lucide-react-native"

type LucideIconName = keyof typeof LucideIcons

type DynamicIconProps = {
	name: LucideIconName
	size?: number
	color?: string
}

export const DynamicIcon = ({ name, size = 24, color = "black" }: DynamicIconProps) => {
	const IconComponent = LucideIcons[name] as React.ComponentType<{ size?: number; color?: string }>

	if (!name || !IconComponent) return <LucideIcons.CircleHelp size={size} color={color} />

	return <IconComponent size={size} color={color} />
}
