import React from "react"
import { ActivityIndicator, useWindowDimensions } from "react-native"
import RenderHTML from "react-native-render-html"
import {
  LoadingContainer,
  ErrorContainer,
  ErrorMessage,
  NewsHeader,
  NewsTitle,
  ShareButton,
  NewsTag,
  Divider,
  ContainerDetails,
  NewsImage,
  ContainerShare,
} from "./styles"
import FullScreen from "@/components/fullscreen"
import { useNewsDetailsViewModel } from "./viewModel"
import shareContent from "./components/ShareScreen/ShareContent"
import { Share } from "lucide-react-native"

interface NewsDetailsViewProps {
  viewModel: ReturnType<typeof useNewsDetailsViewModel>
}

export const NewsDetailsView = ({ viewModel }: NewsDetailsViewProps) => {
  const { news, isFetching, error } = viewModel
  const { width } = useWindowDimensions()

  if (isFetching) {
    return (
      <LoadingContainer>
        <ActivityIndicator size="large" color="#4CAF50" />
      </LoadingContainer>
    )
  }

  if (error) {
    return (
      <ErrorContainer>
        <ErrorMessage>{error.message}</ErrorMessage>
      </ErrorContainer>
    )
  }

  return (
    <FullScreen type="ScrowView">
      <ContainerDetails>
        {news?.fotoCapa && <NewsImage source={{ uri: news.fotoCapa }} />}

        <NewsHeader>
          <NewsTitle>{news?.lead}</NewsTitle>
          <ShareButton />
        </NewsHeader>

        <ContainerShare>
          <NewsTag onPress={() => shareContent(news?.key)}>{news?.categorias.map((c) => c.nome).join(",")}</NewsTag>
          <Share color="#4caf50" size={25} onPress={() => shareContent(news?.key)} />
        </ContainerShare>
        <Divider />

        {/* Renderizando o conteúdo HTML com estilos personalizados */}
        <RenderHTML
          contentWidth={width}
          source={{ html: news?.conteudo.replace(/<br\s*\/?>/g, " ") || "" }}
          tagsStyles={{
            h1: {
              fontSize: 28,
              fontWeight: "bold",
              color: "#333",
              marginBottom: 10,
            },
            h2: {
              fontSize: 24,
              fontWeight: "bold",
              color: "#555",
              marginBottom: 8,
            },
            p: {
              fontSize: 16,
              lineHeight: 24,
              color: "#444",
              marginBottom: 12,
            },
            img: {
              width: "100%",
              height: 200,
              borderRadius: 10,
              marginVertical: 12,
            },
            a: {
              color: "#4CAF50",
              textDecorationLine: "underline",
            },
          }}
          baseStyle={{
            fontFamily: "Poppins_400Regular", // Usando a fonte Poppins
            color: "#333",
          }}
        />
      </ContainerDetails>
    </FullScreen>
  )
}
