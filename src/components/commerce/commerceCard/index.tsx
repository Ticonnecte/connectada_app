import { CommerceCardStyles as CC } from "./styles"

import whatsapp from "@assets/images/whatsapp-paulista.png"
export function CommerceCard() {
  const URL = "https://minervafoods.com/wp-content/uploads/2023/09/HamburguerAlcatraComBacon_1-scaled.jpg"

  return (
    <>
      <CC.Container>
        <CC.TopInfo>
          <CC.IMG source={{ uri: URL }} />

          <CC.TextColumn>
            <CC.Title> Burgueria da Familia</CC.Title>

            <CC.Desc>Hamburguers</CC.Desc>
          </CC.TextColumn>
        </CC.TopInfo>

        <CC.BottomInfo>
          <CC.ProfileButton>
            <CC.ProfileText>Ver perfil</CC.ProfileText>
          </CC.ProfileButton>

          <CC.WhatsappButton>
            <CC.WhatsappIcon source={whatsapp} />
          </CC.WhatsappButton>
        </CC.BottomInfo>
      </CC.Container>
    </>
  )
}
