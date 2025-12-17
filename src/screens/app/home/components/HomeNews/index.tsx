import { HomeNewsStyles as HN } from "./styles"
import { Newspaper } from "lucide-react-native"
import NewsPhoto from "@assets/images/pages/home/NewsPhoto.png"
import { HomeComponentsStyles as BS } from "../styles"
import { ImageSourcePropType } from "react-native"
import { useEffect, useState } from "react"
import { news } from "@/service/noticia/listNewsUseCase"

interface HomeSectionNewsProps {
  newsList: news[]
  handleSendToNewsPage: () => void
}

export function HomeSectionNews({ newsList, handleSendToNewsPage }: HomeSectionNewsProps) {
  const [currentNewsIndex, setCurrentNewsIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentNewsIndex((prevIndex) => (prevIndex === newsList.length - 1 ? 0 : prevIndex + 1))
    }, 5000)

    return () => clearInterval(interval)
  }, [newsList.length])

  const currentNews = newsList[currentNewsIndex]

  return (
    <HN.Container>
      <BS.TitleContainer>
        <Newspaper size={26} color="#242325" />
        <BS.Title>Notícias</BS.Title>
      </BS.TitleContainer>

      <HN.NewsContainer onPress={handleSendToNewsPage}>
        <HN.NewsUpContainer>
          <HN.NewsUpTextContainer>
            <HN.NewsPinContainer>
              <HN.NewsPin>Site</HN.NewsPin>
            </HN.NewsPinContainer>
            <HN.NewsTitle numberOfLines={2} ellipsizeMode="tail">
              {currentNews?.lead}
            </HN.NewsTitle>
          </HN.NewsUpTextContainer>
          <HN.NewsContainerIMG>
            <HN.NewsIMG source={{ uri: currentNews?.fotoCapa }} />
          </HN.NewsContainerIMG>
        </HN.NewsUpContainer>
        <HN.Line />
        <HN.NewsBotContainer>
          <HN.CircleContainer>
            {newsList.map((news, index) =>
              index === currentNewsIndex ? <HN.GreenCircle key={news.id} /> : <HN.Circle key={news.id} />
            )}
          </HN.CircleContainer>
          <HN.GreenTextContainer>
            <HN.GreenText>Veja mais noticias</HN.GreenText>
          </HN.GreenTextContainer>
        </HN.NewsBotContainer>
      </HN.NewsContainer>
    </HN.Container>
  )
}
