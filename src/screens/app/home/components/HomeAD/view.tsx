import React from "react"
import { ActivityIndicator, Text, Linking, ImageSourcePropType, Dimensions } from "react-native"
import { HomeBannerStyles as HB } from "./styles"
import { ImageSlider } from "react-native-image-slider-banner"
import { bannerItem } from "./types"

interface HomeBannerViewProps {
  bannersList: bannerItem[]
  handleBannerClick: (link: string) => void
  isFetching: boolean
  error: unknown
}

export function HomeBannerView({ bannersList, handleBannerClick, isFetching, error }: HomeBannerViewProps) {
  if (isFetching) {
    return <ActivityIndicator size="large" color="#0000ff" />
  }

  if (error) {
    return <Text>❌ Erro ao carregar banners!</Text>
  }
  const { width } = Dimensions.get("window")

  // Defina uma altura com base na largura da tela, para manter a proporção
  // const height = width * 0.45 // Ajuste o valor conforme necessário para a altura
  return (
    <HB.Container>
      <ImageSlider
        data={bannersList as any} // Usando os dados convertidos para imagem e link
        autoPlay
        timer={10000}
        caroselImageStyle={{
          resizeMode: "contain",
          // aspectRatio: "2.58 / 1",
        }}
        caroselImageContainerStyle={{
          alignItems: "center",
          justifyContent: "center",
        }}
        indicatorContainerStyle={{ bottom: -10 }}
        preview={false}
        onClick={(item: any) => handleBannerClick(item?.link)} // Passa o link correto para o redirecionamento
      />
    </HB.Container>
  )
}
