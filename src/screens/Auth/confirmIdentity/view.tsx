import FullScreen from "@/components/fullscreen"
import React from "react"
import { ContentBodyForm } from "@/components/form/styles"
import { ContentFooterForm } from "@/components/form/styles"

import { ButtonForm } from "@/components/form/buttons/Button"
import { InputText } from "@/components/form/inputsNew/inputText"
import { Controller } from "react-hook-form"
import { useConfirmIdentityViewmodel } from "./viewmodel"
import { Title, DescriptionGray, TextContainer, DescriptionBlack } from "./styles"

export function ConfirmIdentityView(props: ReturnType<typeof useConfirmIdentityViewmodel>) {
  const {
    form: { control, handleSubmit, errors, isSubmitting },
  } = props
  return (
    <FullScreen>
      <ContentBodyForm gap>
        <Title>Confirmação de conta</Title>
        <DescriptionGray>Digite o código no qual foi enviado para seu whatsapp</DescriptionGray>
        <Controller
          control={control}
          name="codigo"
          render={({ field: { onChange, onBlur, value } }) => (
            <InputText
              placeholder="Código"
              autoCapitalize="none"
              keyboardType="number-pad"
              maxLength={6}
              onChangeText={onChange}
              onBlur={onBlur}
              value={value}
              error={errors.codigo?.message}
            />
          )}
        />
        <TextContainer>
          <DescriptionBlack>Confirmação de conta</DescriptionBlack>
          <Title>Um código será enviado para seu whatsapp para confirmar a sua identidade.</Title>
          <DescriptionGray>
            Este processo é uma camada extra de segurança, essencial para assegurar a validade e proteção dos seus
            dados.
          </DescriptionGray>
        </TextContainer>
      </ContentBodyForm>
      <ContentFooterForm>
        <ButtonForm title="Enviar código" variant="primary" onPress={handleSubmit} isLoading={isSubmitting} />
      </ContentFooterForm>
    </FullScreen>
  )
}
