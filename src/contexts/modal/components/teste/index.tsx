import { useEffect, useState } from "react"
import { Ionicons } from "@expo/vector-icons"
import { View, TouchableOpacity, Image } from "react-native"
import { styles } from "./styles"
import { useBottomSheetContext } from "../../BottomSheetContext"

export function HomeTest() {
	const { openModal, currentModal } = useBottomSheetContext()

	function toggleSheet() {
		openModal("modal1", { name: "yuri" })
	}

	// useEffect(() => {
	//   console.log(currentModal)
	// }, [currentModal])

	const [imageBase64, setImageBase64] = useState("")

	function exportImage(base64: string) {
		setImageBase64(base64)
	}

	function toggleSheet2() {
		openModal("inputCam", { exportImage: exportImage })
	}

	return (
		<View style={styles.container}>
			<TouchableOpacity style={styles.button} activeOpacity={0.7} onPress={toggleSheet}>
				<Ionicons name="options" size={24} color="green" />
			</TouchableOpacity>
			<TouchableOpacity style={styles.button} activeOpacity={0.7} onPress={toggleSheet2}>
				<Ionicons name="options" size={24} color="red" />
			</TouchableOpacity>
			{imageBase64 && <Image source={{ uri: imageBase64 }} style={{ width: 100, height: 100 }} />}

			{/* {isOpen ? <SheetOne onClose={toggleSheet} /> : <SheetTwo onClose={toggleSheet} />} */}
		</View>
	)
}
// components/SheetOne.tsx
import { Sheet } from "../bottomSheet"
import { Text } from "react-native"

interface Props1 {
	onClose: () => void
	name?: string
}

export function SheetOne({ onClose, name }: Props1) {
	return (
		<Sheet onClose={onClose} height={400}>
			<View style={{ flex: 1, backgroundColor: "green" }}>
				{/* Exemplo: visualização da imagem em base64 (caso queira) */}
				<Text style={styles.title}>2 + {name}</Text>
			</View>
		</Sheet>
	)
}
// components/SheetTwo.tsx

interface Props {
	onClose: () => void
}

export function SheetTwo({ onClose }: Props) {
	return (
		<Sheet onClose={onClose}>
			<View style={{ flex: 1, backgroundColor: "green" }}>
				<Text style={styles.title}>3</Text>
			</View>
		</Sheet>
	)
}
