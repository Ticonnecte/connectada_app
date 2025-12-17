import { Text } from "react-native"
import * as CD from "./styles"
import { Accessibility } from "lucide-react-native"

interface CardHealthMapProps {
  imageUri: string
  address: string
  InfoText: string
  isOpen: boolean
  acessibilidade: boolean
}

export default function CardHealthMap({ InfoText, address, imageUri, isOpen, acessibilidade }: CardHealthMapProps) {
  return (
    <CD.Container>
      {/* <Text>
        <CD.Header
          resizeMode="cover"
          style={{ height: 100, width: 100 }}
          source={{
            uri: "https://vertentedolerio-connectada-gov-br.s3.us-east-1.amazonaws.com/ubs/34106b81-1939-42f1-b8b3-e6f99dfead19/ubsImg.jpg",
          }}
          onError={() => {
            console.log("erro ao carregar imagem")
          }}
        />
      </Text> */}
      <CD.Body>
        <CD.Address>{address}</CD.Address>
      </CD.Body>
      <CD.Footer>
        <CD.Status isOpen={isOpen} />
        <CD.InfoText>{InfoText}</CD.InfoText>
        {acessibilidade && <Accessibility style={{ marginLeft: "auto" }} size={32} color="black" />}
      </CD.Footer>
    </CD.Container>
  )
}
