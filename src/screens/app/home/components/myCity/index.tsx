import { MyCityStyles as MC } from "./styles"
import { Building2 } from "lucide-react-native"
// import InfoPhotoOne from "@assets/images/pages/home/InfoPhotoOne.png"
import InfoPhotoOnePaulista from "@assets/images/pages/home/InfoPhotoOnePaulista.png"
import InfoPhotoTwo from "@assets/images/pages/home/InfoPhotoTwo.png"
import { HomeComponentsStyles as BS } from "../styles"
import { Linking } from "react-native"

export function MyCity() {
  const sendToWiki = () => {
    const url = "https://pt.wikipedia.org/wiki/Paulista_(Pernambuco)"
    Linking.openURL(url)
  }

  const sendToNoticias = () => {
    const url = "https://paulista.pe.gov.br/2024/dinamico/noticias.php"
    Linking.openURL(url)
  }

  return (
    <MC.Container>
      <BS.TitleContainer>
        <Building2 size={26} color="#242325" />
        <BS.Title>Minha Cidade</BS.Title>
      </BS.TitleContainer>

      <MC.ButtonContainer>
        <MC.Button onPress={sendToWiki}>
          <MC.ButtonIMG source={InfoPhotoOnePaulista} />
          <MC.ButtonTitle>Saiba Mais</MC.ButtonTitle>
          <MC.ButtonDesc>Conheça um pouco mais sobre nossa cidade</MC.ButtonDesc>
        </MC.Button>

        <MC.Button onPress={sendToNoticias}>
          <MC.ButtonIMG source={InfoPhotoTwo} />
          <MC.ButtonTitle>Informações</MC.ButtonTitle>
          <MC.ButtonDesc>Eventos, palestras e programas </MC.ButtonDesc>
        </MC.Button>
      </MC.ButtonContainer>
    </MC.Container>
  )
}
