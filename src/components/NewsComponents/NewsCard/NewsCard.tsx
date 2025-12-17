import React from "react"
import { Image, Text, TouchableOpacity } from "react-native"
import { formatDistanceToNow, parseISO } from "date-fns"
import { useNavigation } from "@react-navigation/native"
import { ptBR } from "date-fns/locale"
import { NativeStackNavigationProp } from "@react-navigation/native-stack"
import { RootStackParamList } from "@/types/navigation"
import { CardContainer, CardDate, CardContent, CardTitle, CardImage, CardCategory } from "./styles"
import useNewsDetailsStore from "@/screens/app/news/NewsDetails/store"
import useSessionStore from "@/store/session"

interface NewsCardProps {
	id: string
	date: string
	title: string
	image: { uri: string }
	category: string
}

const formatTimeAgo = (dateString: string) => {
	const date = parseISO(dateString)
	return formatDistanceToNow(date, { locale: ptBR, addSuffix: true })
}

const NewsCard: React.FC<NewsCardProps> = ({ id, date, title, image, category }) => {
	const navigation = useNavigation()

	const handlePress = async () => {
		navigation.navigate("NewsDetails", { id: id })
	}

	return (
		<TouchableOpacity onPress={handlePress} activeOpacity={0.9}>
			<CardContainer>
				<CardDate>{formatTimeAgo(date)}</CardDate>
				<CardContent>
					<CardTitle numberOfLines={2}>{title}</CardTitle>
					<CardImage source={image} />
				</CardContent>
				{category && category.length > 0 && <CardCategory>{category}</CardCategory>}
			</CardContainer>
		</TouchableOpacity>
	)
}

export default NewsCard
