import { HomeComponentsStyles as HC } from "@/screens/app/home/components/styles"
import { NewsCardStyles as NC } from "./styles"
import { Badge } from "@/components/form/badget"
import { formatDate } from "@/utils/formatDate"
import { useMemo } from "react"

interface NewsCardProps {
  handleSendToDetails: () => void
  article: string
  date: Date
  imageURL: string
}

export function NewsCard({ article, date, imageURL, handleSendToDetails }: NewsCardProps) {
  const dateFormated = useMemo(() => {
    return formatDate(date).dateFormat
  }, [date])
  return (
    <NC.NewsContainer onPress={handleSendToDetails}>
      <NC.NewsUpContainer>
        <NC.NewsUpTextContainer>
          <NC.NewsTitle>{dateFormated}</NC.NewsTitle>
          <NC.NewsTitle>{article}</NC.NewsTitle>
        </NC.NewsUpTextContainer>
        <NC.NewsContainerIMG>
          <NC.NewsIMG source={{ uri: imageURL }} />
        </NC.NewsContainerIMG>
      </NC.NewsUpContainer>
      <NC.NewsBotContainer>
        <Badge label="" />
      </NC.NewsBotContainer>
    </NC.NewsContainer>
  )
}
