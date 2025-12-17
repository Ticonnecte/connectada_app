import FullScreen from "@/components/fullscreen"
import { GuestStyles as S } from "./styles"
import React from "react"

import { ButtonForm } from "@/components/form/buttons/Button"
import { Hand } from "lucide-react-native"
import { ContentBodyForm, ContentFooterForm } from "@/components/form/styles"
import { useLoginAsGuestViewModel } from "./viewmodel"

export function LoginAsGuestView(props: ReturnType<typeof useLoginAsGuestViewModel>) {
  const { handleGuestLogin, handleNavigateToAuth } = props
  return (
    <FullScreen>
      <ContentBodyForm gap>
        <S.ContainerHand>
          <Hand size={150} color="black" strokeWidth={1} />
          <S.WarningText>Você está entrando com acesso limitado</S.WarningText>
        </S.ContainerHand>
        <S.ExplainText>Entrando como convidado você tem acesso limitado as funcionalidades do app.</S.ExplainText>
        <S.ExplainText>Para ter uma experiência completa acesse atravês de uma conta.</S.ExplainText>
      </ContentBodyForm>
      <ContentFooterForm>
        <ButtonForm title="Criar uma conta ou fazer login" variant="outline" onPress={handleNavigateToAuth} />
        <ButtonForm title="Entrar como convidado" variant="primary" onPress={handleGuestLogin} />
      </ContentFooterForm>
    </FullScreen>
  )
}
