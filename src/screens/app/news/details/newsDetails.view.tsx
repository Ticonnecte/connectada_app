import FullScreen from "@/components/fullscreen"
import { useNewsDetailsViewModel } from "./newsDetails.viewmodel"
import { NewsDetailsStyles as ND } from "./styles"
import NewsPhoto from "@assets/images/pages/home/NewsPhoto.png"
import { Badge } from "@/components/form/badget"
import { Share2 } from "lucide-react-native"

export function NewsDetailsScreenView(props: ReturnType<typeof useNewsDetailsViewModel>) {
  return (
    <FullScreen type="ScrowView">
      <ND.BannerContainer>
        <ND.BannerIMG source={NewsPhoto} />
      </ND.BannerContainer>
      <ND.Title>Avisos sobre as fortes chuvas que virá nos dias 20 e 21 de Fevereiro</ND.Title>
      <ND.BottomContainer>
        <Badge />
        <Share2 size={24} color="#242325" />
      </ND.BottomContainer>
      <ND.Line />
    </FullScreen>
  )
}
