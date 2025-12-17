import React from "react"
import { Image, Text, TouchableOpacity } from "react-native"
import { formatDistanceToNow, parseISO } from "date-fns"
import { useNavigation } from "@react-navigation/native"
import { ptBR } from "date-fns/locale"
import { NativeStackNavigationProp } from "@react-navigation/native-stack"
import { RootStackParamList } from "@/types/navigation"

import useNewsDetailsStore from "@/screens/app/news/NewsDetails/store"
import useSessionStore from "@/store/session"
import { CardContainer, CardContent, CardImage, CardTitle } from "./styles"
import { InfoList } from "@/service/categoriaInfo/getCategoriasAtivasUseCase"

interface NewsCardProps {
	id: string
	title: string
	image: { uri: string }
}

const InfoCard: React.FC<NewsCardProps> = ({ id, title, image }) => {
	const navigation = useNavigation()

	const handlePress = async () => {
		navigation.navigate("InfoDetails", { id: id })
	}

	return (
		<TouchableOpacity onPress={handlePress} activeOpacity={0.9}>
			<CardContainer>
				<CardContent>
					<CardTitle numberOfLines={2}>{title}</CardTitle>
					<CardImage source={image} />
				</CardContent>
			</CardContainer>
		</TouchableOpacity>
	)
}

export default InfoCard
