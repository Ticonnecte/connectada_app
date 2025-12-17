// CreateSellerProfileCard.tsx
import { sellerProfileCardStyles as S } from "./styles"
import { UserPlus } from "lucide-react-native"

interface Props {
  onPress: () => void
}

export function CreateSellerProfileCard({ onPress }: Props) {
  return (
    <S.Container onPress={onPress}>
      <S.Row>
        <S.IconContainer>
          <UserPlus size={36} color="black" />
        </S.IconContainer>

        <S.TextContent>
          <S.Title>Crie seu comércio</S.Title>
        </S.TextContent>
      </S.Row>
      <S.Subtitle>
        Siga o passo a passo e configure seu perfil para poder cadastrar seus serviços ou produtos
      </S.Subtitle>
      <S.Button>
        <S.ButtonText>Criar meu comércio</S.ButtonText>
      </S.Button>
    </S.Container>
  )
}

