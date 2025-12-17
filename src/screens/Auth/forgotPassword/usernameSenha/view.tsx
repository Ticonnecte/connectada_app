import FullScreen from "@/components/fullscreen"
import React from "react"
import { ContentBodyForm } from "@/components/form/styles"
import { ContentFooterForm } from "@/components/form/styles"

import { ButtonForm } from "@/components/form/buttons/Button"
import { InputText } from "@/components/form/inputsNew/inputText"
import { Controller } from "react-hook-form"
import { Title, DescriptionGray, TextContainer, DescriptionBlack } from "./styles"

import UsernameSenhaViewmodel from "./viewmodel"
import { phoneApplyMask } from "@/utils/format/masks"

export function UsernameSenhaView(props: ReturnType<typeof UsernameSenhaViewmodel>) {
  const {
    form: { control, handleSubmit, errors, isSubmitting },
  } = props
  return (
    <FullScreen>
      <ContentBodyForm gap>
        <Title>Insira seu nº de celular</Title>
        {/* <DescriptionGray>Digite o código no qual foi enviado para seu whatsapp</DescriptionGray> */}
        <Controller
          control={control}
          name="numeroDeCelular"
          render={({ field: { onChange, onBlur, value }, fieldState: { error } }) => (
            <InputText
              autoCorrect={false}
              autoCapitalize="none"
              secureTextEntry={false}
              keyboardType="phone-pad"
              placeholder="Celular"
              onChangeText={(text) => {
                onChange(phoneApplyMask(text))
              }}
              onBlur={onBlur}
              value={value}
              error={error?.message}
            />
          )}
        />
        <TextContainer>
          {/* <DescriptionBlack>Confirmação de conta</DescriptionBlack> */}
          <Title>Um código será enviado para seu whatsapp para confirmar a sua identidade.</Title>
          <DescriptionGray>
            Este processo é uma camada extra de segurança, essencial para assegurar a validade e proteção dos seus
            dados.
          </DescriptionGray>
        </TextContainer>
      </ContentBodyForm>
      <ContentFooterForm>
        <ButtonForm title="Confirmar" variant="primary" onPress={handleSubmit} isLoading={isSubmitting} />
      </ContentFooterForm>
    </FullScreen>
  )
}
