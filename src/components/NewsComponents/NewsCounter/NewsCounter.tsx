import React from "react"
import { View, Text } from "react-native"
import { NewsCounterContainer, NewsCounterText } from "./styles"
import { Newspaper } from "lucide-react-native"

interface NewsCounterProps {
  count: number
}

const NewsCounter: React.FC<NewsCounterProps> = ({ count }) => (
  <NewsCounterContainer>
    <Newspaper size={24} color="black" />
    <NewsCounterText>{count} Notícia(s)</NewsCounterText>
  </NewsCounterContainer>
)

export default NewsCounter
