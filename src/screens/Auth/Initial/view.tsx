import FullScreen from "@/components/fullscreen"
import { InitialStyles as S } from "./styles"
import useInitialViewModel from "./viewmodel"
import React from "react"
import logoHorizontal from "@assets/images/logo-horizontal.png"
import marketingArt from "@assets/images/undraw_mobile-marketing.png"
import { ButtonForm } from "@/components/form/buttons/Button"

export function InitialView(props: ReturnType<typeof useInitialViewModel>) {
  const { SendToLoginPage, SendToRegisterPage, SendToLoginAsGuestPage } = props
  return (
    <FullScreen>
      <S.Container>
        <S.LogoHorizontalImage source={logoHorizontal} />
        <S.Art source={marketingArt} />
      </S.Container>

      <S.ContentFooter>
        <ButtonForm title="Cadastro" variant="outline" onPress={SendToRegisterPage} />
        <ButtonForm title="Login" variant="primary" onPress={SendToLoginPage} />
        <ButtonForm title="Entrar como convidado" variant="transparent" onPress={SendToLoginAsGuestPage} />
      </S.ContentFooter>
    </FullScreen>
  )
}
