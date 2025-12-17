// import { HomeBannerStyles as HB } from "./styles"
// import { ImageSlider } from "react-native-image-slider-banner"
// import { Linking } from "react-native"

// interface ImagesData {
//   img: string
//   link: string
// }

// export function HomeBanner() {
//   const images: ImagesData[] = [
//     {
//       img: "https://img.freepik.com/fotos-gratis/nave-espacial-brilhante-orbita-planeta-em-galaxia-estrelada-gerada-por-ia_188544-9655.jpg?t=st=1742409914~exp=1742413514~hmac=f6bcf3dd2dae3880538c7ca35e8d31253b9bb45312d917450ea34acfd6c3546c&w=1060",
//       link: "https://www.nasa.gov",
//     },
//     {
//       img: "https://thumbs.dreamstime.com/b/environment-earth-day-hands-trees-growing-seedlings-bokeh-green-background-female-hand-holding-tree-nature-field-gra-130247647.jpg",
//       link: "https://www.greenpeace.org/brasil/",
//     },
//     {
//       img: "https://cdn.pixabay.com/photo/2015/04/19/08/32/marguerite-729510__340.jpg",
//       link: "https://www.giulianaflores.com.br",
//     },
//   ]

//   return (
//     <HB.Container>
//       <ImageSlider
//         data={images}
//         autoPlay
//         timer={10000}
//         caroselImageStyle={{
//           resizeMode: "cover",
//         }}
//         caroselImageContainerStyle={{ height: 220, alignItems: "center", justifyContent: "center" }}
//         preview={false}
//         onClick={(item) => Linking.openURL(item.link)}
//       />
//     </HB.Container>
//   )
// }

import React from "react"
import { AxiosAdapter } from "@/infra/http/axiosAdapter"
import { HomeBannerView } from "./view"
import { HttpClient } from "@/types/interfaces/HttpClient" // Certifique-se de importar o httpClient corretamente
import useBannersViewModel from "./viewmodel"
import { Linking } from "react-native"

export default function HomeBanner() {
  const { bannersList, isFetching, error } = useBannersViewModel({ httpClient: AxiosAdapter() })
  // Função que lida com o clique no banner
  const handleBannerClick = (link: string) => {
    Linking.openURL(link)
  }

  return (
    <HomeBannerView
      bannersList={bannersList}
      handleBannerClick={handleBannerClick}
      isFetching={isFetching}
      error={error}
    />
  )
}
